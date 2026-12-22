"""Read-only snapshot of the live site (pages, blog, assets) into migration/live-snapshot."""
import concurrent.futures as cf
import html
import json
import pathlib
import posixpath
import re
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "migration" / "live-snapshot"
HOST = "www.scoutagentics.com"
BASE = f"https://{HOST}"
UA = {"User-Agent": "Mozilla/5.0 (site-migration-snapshot)"}
ASSET_EXT = re.compile(r"\.(css|js|png|jpe?g|jfif|pjpeg|gif|svg|webp|avif|bmp|tiff?|ico|cur|woff2?|ttf|eot|otf|mp4|webm|mov|mp3|pdf|json|xml|txt|webmanifest)$", re.I)


def fetch(url):
    parts = urllib.parse.urlsplit(url)
    safe = urllib.parse.urlunsplit(parts._replace(path=urllib.parse.quote(parts.path, safe="/%:@,+()'")))
    for attempt in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(safe, headers=UA), timeout=45) as r:
                return r.status, r.geturl(), r.headers.get_content_type(), r.read()
        except urllib.error.HTTPError as e:
            return e.code, url, "", e.read() if e.code == 404 else b""
        except Exception as e:  # network hiccup: retry
            err = e
    return 0, url, str(err), b""


def local_path(path):
    path = urllib.parse.unquote(path).lstrip("/")
    if path == "" or path.endswith("/"):
        path += "index.html"
    target = (OUT / path).resolve()
    if OUT.resolve() not in target.parents:
        raise ValueError(path)
    return target


def refs(body, base_url, is_css):
    text = body.decode("utf-8", "replace")
    found = []
    if not is_css:
        live = re.sub(r"<!--.*?-->", "", text, flags=re.S)
        found += re.findall(r"""(?:href|src|data-src|poster|content|data-bg)\s*=\s*"([^"]*)\"""", live)
        found += re.findall(r"""(?:href|src)\s*=\s*'([^']*)'""", live)
        for srcset in re.findall(r"""srcset\s*=\s*"([^"]*)\"""", live):
            found += [p.strip().split(" ")[0] for p in srcset.split(",")]
    # url(...) values may be quoted or contain CSS escapes such as "\ " and "\)".
    for quoted1, quoted2, bare in re.findall(r"""url\(\s*(?:"([^"]*)"|'([^']*)'|((?:\\.|[^'")\\])+))\s*\)""", text):
        found.append(quoted1 or quoted2 or re.sub(r"\\(.)", r"\1", bare.strip()))
    found += re.findall(r"""@import\s+['"]([^'"]+)['"]""", text)
    out = set()
    for ref in found:
        ref = html.unescape(ref.strip())
        if not ref or ref.startswith(("#", "data:", "mailto:", "tel:", "javascript:", "{")):
            continue
        url = urllib.parse.urljoin(base_url, ref)
        p = urllib.parse.urlsplit(url)
        if p.hostname == "blog.scoutagentics.com" and p.path.startswith("/wp-content/"):
            out.add(BASE + "/blog" + p.path)  # old blog host, same files under /blog/
            continue
        if p.hostname not in (HOST, "scoutagentics.com"):
            continue
        out.add(BASE + (p.path or "/"))
    return out


def is_page(url):
    p = urllib.parse.unquote(urllib.parse.urlsplit(url).path)
    if p.endswith(".html") or p == "/":
        return True
    # WordPress pretty URLs
    return p.startswith("/blog/") and p.endswith("/") and not re.search(r"/(wp-json|wp-admin|feed|embed|comments)/|/wp-content/", p)


def main():
    seeds = {BASE + "/", BASE + "/blog/", BASE + "/sitemap.xml", BASE + "/robots.txt",
             BASE + "/llms.txt", BASE + "/llm-full.txt", BASE + "/favicon.ico",
             BASE + "/blog/feed/", BASE + "/blog/sitemap_index.xml",
             BASE + "/blog/post-sitemap.xml", BASE + "/blog/page-sitemap.xml"}
    for f in ROOT.rglob("*.html"):
        rel = f.relative_to(ROOT).as_posix()
        if not rel.startswith(("migration/", "next-app/")):
            seeds.add(f"{BASE}/{rel}")
    for name in ("/sitemap.xml", "/blog/post-sitemap.xml", "/blog/page-sitemap.xml"):
        _, _, _, body = fetch(BASE + name)
        for loc in re.findall(rb"<loc>\s*([^<]+?)\s*</loc>", body):
            u = urllib.parse.urlsplit(html.unescape(loc.decode()))
            seeds.add(BASE + urllib.parse.unquote(u.path))

    seen, queue, report = set(), {urllib.parse.unquote(s) for s in seeds}, {}
    with cf.ThreadPoolExecutor(8) as pool:
        while queue:
            batch = sorted(queue - seen)
            queue = set()
            seen |= set(batch)
            for url, (status, final, ctype, body) in zip(batch, pool.map(fetch, batch)):
                path = urllib.parse.urlsplit(url).path
                report[path] = {"status": status, "type": ctype, "bytes": len(body),
                                "final": urllib.parse.unquote(final) if urllib.parse.unquote(final) != url else None}
                if status != 200:
                    if path == "/__404":
                        pass
                    continue
                if urllib.parse.unquote(final) != url:
                    queue.add(urllib.parse.unquote(final))
                    continue
                target = local_path(path)
                if ctype == "text/html" and not str(target).endswith(".html"):
                    continue
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(body)
                is_css = ctype == "text/css" or path.lower().endswith(".css")
                if ctype == "text/html" or is_css:
                    for r in refs(body, url, is_css):
                        r = urllib.parse.unquote(r)
                        rp = urllib.parse.urlsplit(r).path
                        if re.search(r"/(wp-json|wp-admin)/|xmlrpc|wp-login|/feed/$", rp) and rp != "/blog/feed/":
                            continue
                        if is_page(r) or ASSET_EXT.search(rp):
                            queue.add(r)

    _, _, _, body = fetch(BASE + "/__missing_page_probe__.html")
    (OUT / "__404.html").write_bytes(body)

    api = OUT / "_wp-api"
    api.mkdir(exist_ok=True)
    for kind in ("posts", "pages", "categories", "tags", "users", "media"):
        items, page = [], 1
        while True:
            status, _, _, body = fetch(f"{BASE}/blog/wp-json/wp/v2/{kind}?per_page=100&page={page}")
            if status != 200:
                break
            chunk = json.loads(body)
            items += chunk
            if len(chunk) < 100:
                break
            page += 1
        (api / f"{kind}.json").write_text(json.dumps(items, indent=1))

    (ROOT / "migration" / "crawl-report.json").write_text(json.dumps(report, indent=1, sort_keys=True))
    ok = [p for p, r in report.items() if r["status"] == 200]
    print("fetched", len(ok), "of", len(report))
    print("html pages (non-blog):", sum(1 for p in ok if report[p]["type"] == "text/html" and not p.startswith("/blog/")))
    print("html pages (blog):", sum(1 for p in ok if report[p]["type"] == "text/html" and p.startswith("/blog/")))
    for p, r in sorted(report.items()):
        if r["status"] != 200 or r["final"]:
            print(r["status"], p, r["final"] or "")


if __name__ == "__main__":
    main()
