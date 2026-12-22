(function () {
    'use strict';

    function initOffcanvas(offcanvas) {
        var sections = [];
        offcanvas.querySelectorAll('.dropdown-toggle[data-bs-target]').forEach(function (toggle) {
            var panel = offcanvas.querySelector(toggle.getAttribute('data-bs-target'));
            if (panel) sections.push({ toggle: toggle, panel: panel });
        });
        if (!sections.length) return;

        function collapseAll() {
            sections.forEach(function (section) {
                section.panel.style.display = 'none';
                section.toggle.setAttribute('aria-expanded', 'false');
            });
        }

        sections.forEach(function (section) {
            section.toggle.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopImmediatePropagation(); // don't let Bootstrap's collapse also run

                var willOpen = section.panel.style.display !== 'block';
                collapseAll(); // accordion: only one section open at a time
                if (willOpen) {
                    section.panel.style.display = 'block';
                    section.toggle.setAttribute('aria-expanded', 'true');
                }
            });
        });
    }

    function init() {
        document.querySelectorAll('.offcanvas').forEach(initOffcanvas);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

// Booking popup: /lu/ landing pages use the Calendly widget, all other pages open Zoho Bookings.
// The function keeps its old name (openGCalPopup) because every "Book a Demo" button on the
// site calls it via onclick.
(function () {
    'use strict';

    var ZOHO_BOOKING_URL = 'https://scoutagentics.zohobookings.com/5014104000000046008/#/5014104000000046008?Source=website';
    var CALENDLY_URL = 'https://calendly.com/chawes-anisolutions/scout-discovery-call?utm_source=website&utm_medium=website&utm_campaign=scout_discovery';
    var WIDGET_CSS = 'https://assets.calendly.com/assets/external/widget.css';
    var WIDGET_JS = 'https://assets.calendly.com/assets/external/widget.js';
    var widgetLoading = null;

    // Load Calendly's widget on first click only, so it doesn't cost anything on page load.
    function loadWidget() {
        if (window.Calendly) return Promise.resolve();
        if (widgetLoading) return widgetLoading;

        var css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = WIDGET_CSS;
        document.head.appendChild(css);

        widgetLoading = new Promise(function (resolve, reject) {
            var s = document.createElement('script');
            s.src = WIDGET_JS;
            s.async = true;
            s.onload = resolve;
            s.onerror = function () { widgetLoading = null; reject(); };
            document.head.appendChild(s);
        });
        return widgetLoading;
    }

    // Zoho refuses to be framed on the normal booking URL (X-Frame-Options: DENY), so the popup
    // must use the /portal-embed URL. Keep the booking ID the same in both URLs.
    var ZOHO_EMBED_URL = 'https://scoutagentics.zohobookings.com/portal-embed#/5014104000000046008?Source=website';
    var ZOHO_CSS =
        '.zb-dialog{width:min(1280px,calc(100vw - 24px));height:min(860px,calc(100vh - 24px));max-width:none;max-height:none;' +
        'margin:auto;padding:0;border:0;border-radius:12px;overflow:hidden;background:#f2f4f7;box-shadow:0 24px 64px rgba(0,0,0,.35)}' +
        '.zb-dialog[open]{display:flex;flex-direction:column}' +
        '.zb-dialog::backdrop{background:rgba(0,0,0,.65)}' +
        '.zb-bar{display:flex;align-items:center;justify-content:flex-end;gap:12px;padding:4px 10px;background:#fff;border-bottom:1px solid #e3e6ea}' +
        '.zb-tab{font-size:14px;color:#0f6883;text-decoration:underline}' +
        '.zb-close{width:36px;height:36px;border:0;border-radius:8px;background:transparent;color:#1d2430;font-size:24px;line-height:1;cursor:pointer}' +
        '.zb-close:hover{background:#eef0f3}' +
        '.zb-body{position:relative;flex:1;min-height:0;overflow:hidden}' +
        '.zb-loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#4a5260}' +
        '.zb-frame{display:block;position:relative;width:100%;height:100%;border:0}' +
        // The seasonal theme hides the real pointer and draws its own, which can't appear above a
        // modal dialog. Restore the normal pointer inside the popup.
        'html .zb-dialog,html.tg-cursor-on .zb-dialog,html.tg-cursor-on .zb-dialog *,html.xm-cursor-on .zb-dialog,html.xm-cursor-on .zb-dialog *{cursor:auto !important}' +
        'html.tg-cursor-on .zb-dialog .zb-tab,html.tg-cursor-on .zb-dialog .zb-close,html.xm-cursor-on .zb-dialog .zb-tab,html.xm-cursor-on .zb-dialog .zb-close{cursor:pointer !important}' +
        '@media (max-width:600px){.zb-dialog{width:100vw;height:100vh;height:100dvh;border-radius:0}}';

    function openZohoPopup() {
        if (document.querySelector('.zb-dialog')) return; // Already open

        var style = document.getElementById('zb-styles');
        if (!style) {
            style = document.createElement('style');
            style.id = 'zb-styles';
            document.head.appendChild(style);
        }
        style.textContent = ZOHO_CSS;

        // A modal <dialog> sits above everything, including an open Bootstrap offcanvas menu.
        var dialog = document.createElement('dialog');
        if (typeof dialog.showModal !== 'function') {
            window.open(ZOHO_BOOKING_URL, '_blank', 'noopener,noreferrer');
            return;
        }
        dialog.className = 'zb-dialog';
        dialog.setAttribute('aria-label', 'Book a demo');
        dialog.innerHTML =
            '<div class="zb-bar">' +
                '<a class="zb-tab" target="_blank" rel="noopener noreferrer">Open in new tab</a>' +
                '<button type="button" class="zb-close" aria-label="Close booking popup">&times;</button>' +
            '</div>' +
            '<div class="zb-body">' +
                '<div class="zb-loading">Loading calendar&hellip;</div>' +
                '<iframe class="zb-frame" title="Book a demo"></iframe>' +
            '</div>';
        var zbBody = dialog.querySelector('.zb-body');
        var zbFrame = dialog.querySelector('.zb-frame');
        dialog.querySelector('.zb-tab').href = ZOHO_BOOKING_URL;

        // Zoho Bookings requires >=1280px width to keep its 3-column layout pinned (left header,
        // calendar, time slots) without stacking and creating an outer scrollbar. Use CSS zoom
        // instead of transform: scale(...) when .zb-body is narrower than 1280px or shorter than
        // 640px so Chromium re-rasterizes text/borders sharply without GPU texture blur.
        function fitZohoFrame() {
            var bw = zbBody.clientWidth;
            var bh = zbBody.clientHeight;
            if (!bw || !bh) return;

            if (window.innerWidth <= 600) {
                zbFrame.style.width = '100%';
                zbFrame.style.height = '100%';
                zbFrame.style.zoom = '1';
                zbFrame.style.transform = 'none';
                zbFrame.style.transformOrigin = '';
                return;
            }

            var scale = Math.min(1, bw / 1280, bh / 640);
            if (scale < 1) {
                zbFrame.style.width = Math.max(1280, Math.round(bw / scale)) + 'px';
                zbFrame.style.height = Math.floor(bh / scale) + 'px';
                zbFrame.style.zoom = String(scale);
                zbFrame.style.transform = 'none';
                zbFrame.style.transformOrigin = '';
            } else {
                zbFrame.style.width = '100%';
                zbFrame.style.height = '100%';
                zbFrame.style.zoom = '1';
                zbFrame.style.transform = 'none';
                zbFrame.style.transformOrigin = '';
            }
        }

        var resizeObserver = typeof ResizeObserver === 'function'
            ? new ResizeObserver(fitZohoFrame)
            : null;
        if (resizeObserver) resizeObserver.observe(zbBody);
        window.addEventListener('resize', fitZohoFrame);

        var root = document.documentElement;
        var previousOverflow = root.style.overflow;

        dialog.querySelector('.zb-close').addEventListener('click', function () { dialog.close(); });
        dialog.addEventListener('click', function (e) {
            if (e.target === dialog) dialog.close(); // Click on the dark backdrop
        });
        // Don't let Escape also reach (and close) an offcanvas menu behind the popup.
        dialog.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') e.stopPropagation();
        });
        dialog.addEventListener('close', function () {
            if (resizeObserver) resizeObserver.disconnect();
            window.removeEventListener('resize', fitZohoFrame);
            root.style.overflow = previousOverflow;
            dialog.remove(); // The next open starts with a fresh calendar
        });

        document.body.appendChild(dialog);
        root.style.overflow = 'hidden';
        dialog.showModal();
        fitZohoFrame();
        zbFrame.src = ZOHO_EMBED_URL;
    }

    window.openGCalPopup = function () {
        if (window.location.pathname.indexOf('/lu/') === -1) {
            openZohoPopup();
            return false;
        }
        loadWidget().then(function () {
            window.Calendly.initPopupWidget({ url: CALENDLY_URL });
        }).catch(function () {
            // Widget blocked or offline: fall back to the plain Calendly page.
            window.open(CALENDLY_URL, '_blank', 'noopener,noreferrer');
        });
        return false;
    };

    // Kept so any existing callers don't throw.
    window.closeGCalPopup = function () {
        return false;
    };
})();

// === "Subscribe to Newsletter" menu link: smooth-scroll to the footer newsletter ===
(function () {
    'use strict';

    function scrollToNewsletter() {
        // Older case study pages have no newsletter card, so fall back to the footer itself.
        var target = document.querySelector('#footer .footer-newsletter-card') || document.getElementById('footer');
        var nav = document.querySelector('nav.fixed-top');
        var offset = (nav ? nav.getBoundingClientRect().bottom : 0) + 16;
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        window.scrollTo({
            top: target.getBoundingClientRect().top + window.pageYOffset - offset,
            behavior: reduceMotion ? 'auto' : 'smooth'
        });
    }

    // The desktop mega-menu is opened by CSS :hover, so it would stay open under a resting pointer.
    // Force it closed until the pointer leaves or re-enters the menu item.
    function dismissMegaMenu(link) {
        var menu = link.closest('.dropdown-menu-d');
        if (!menu) return;
        var item = menu.closest('.nav-item');

        if (!document.getElementById('menu-dismissed-style')) {
            var style = document.createElement('style');
            style.id = 'menu-dismissed-style';
            style.textContent = '.nav-item.menu-dismissed .dropdown-menu-d{display:none !important}';
            document.head.appendChild(style);
        }

        function restore() {
            item.classList.remove('menu-dismissed');
            item.removeEventListener('mouseleave', restore);
            item.removeEventListener('mouseenter', restore);
        }

        item.classList.add('menu-dismissed');
        item.addEventListener('mouseleave', restore);
        item.addEventListener('mouseenter', restore);
        link.blur();
    }

    document.addEventListener('click', function (e) {
        var link = e.target.closest('a[href="#footer"]');
        if (!link || !document.getElementById('footer')) return;
        // Leave open-in-new-tab clicks to the browser.
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        dismissMegaMenu(link);

        // On mobile the link sits in the offcanvas menu, which locks page scroll until it has closed.
        var menu = link.closest('.offcanvas.show');
        if (menu && window.bootstrap) {
            menu.addEventListener('hidden.bs.offcanvas', scrollToNewsletter, { once: true });
            window.bootstrap.Offcanvas.getOrCreateInstance(menu).hide();
        } else {
            scrollToNewsletter();
        }
    });
})();

// === Seasonal Theme Loader (Thanksgiving / Holidays) ===
(function () {
  var ENABLE_SEASONAL_THEME = true; // Change to false to turn off the theme site-wide

  if (!ENABLE_SEASONAL_THEME) return;
  if (location.pathname.indexOf('/lu/') === 0) return; // Skip campaign landing pages
  if (/\/pricing-page(\.html)?$/i.test(location.pathname)) return; // Skip Pricing page
  if (document.querySelector('script[src*="/seasonal/scout-seasonal.js"]')) return; // Avoid double-loading

  var seasonalScript = document.createElement('script');
  seasonalScript.src = '/seasonal/scout-seasonal.js';
  seasonalScript.defer = true;
  (document.body || document.head).appendChild(seasonalScript);
})();
