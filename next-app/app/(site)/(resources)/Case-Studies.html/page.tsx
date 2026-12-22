// Generated from the live site by scripts/migrate; safe to edit by hand.
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import LegacyRuntime from '../../../../components/runtime/LegacyRuntime';
import SiteFooter from '../../../../components/site/SiteFooter';

const scripts = [
  {
    "src": "https://www.googletagmanager.com/gtag/js?id=G-H7C27QBC71"
  },
  {
    "src": "/legacy/694423d3b9.js"
  },
  {
    "src": "/legacy/adf4aef123.js"
  },
  {
    "src": "https://cdnjs.cloudflare.com/ajax/libs/popper.js/2.11.3/umd/popper.min.js"
  },
  {
    "src": "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
  },
  {
    "src": "/JS/offcanvas.js"
  },
  {
    "src": "/legacy/6b5579724f.js"
  },
  {
    "src": "//js.hsforms.net/forms/embed/v2.js"
  }
];

export default function Page() {
  return (
    <>
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Scout" />
      <meta name="keywords" content="agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="/site/css/banner.css" />
      <link rel="stylesheet" href="/site/css/alert-policy.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" type="image/png" sizes="96x96" href="/Images/favicon-96x96.png" />
      <link rel="icon" type="image/svg+xml" href="/Images/favicon.svg" />
      <link rel="apple-touch-icon" sizes="180x180" href="/Images/logoforios.png" />
      <title>
        {"Case Studies on AI Monitoring & Observability | Scout"}
      </title>
      <meta name="title" content={"Case Studies on AI Monitoring & Observability | Scout"} />
      <meta name="description" content="Explore Scout case studies showcasing real-world AI monitoring, reliability improvements, and observability wins across enterprise IT environments." />
      <meta property="og:title" content={"Case Studies on AI Monitoring & Observability | Scout"} />
      <meta property="og:description" content="Explore Scout case studies showcasing real-world AI monitoring, reliability improvements, and observability wins across enterprise IT environments." />
      <meta property="og:url" content="https://www.scoutagentics.com/Case-Studies.html" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://www.scoutagentics.com/Images/case-studies/Case-study-1-meta.jpg" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={"Case Studies on AI Monitoring & Observability | Scout"} />
      <meta name="twitter:description" content="Explore Scout case studies showcasing real-world AI monitoring, reliability improvements, and observability wins across enterprise IT environments." />
      <meta name="twitter:image" content="https://www.scoutagentics.com/Images/case-studies/Case-study-1-meta.jpg" />
      <link rel="canonical" href="https://www.scoutagentics.com/Case-Studies.html" />
      <style dangerouslySetInnerHTML={{ __html: "\n   .common-casestudies{\n    font-family: \"DM Sans\", sans-serif;\n   }\n   \n   /* Search Bar Styles */\n   .search-container {\n       position: relative;\n       margin-bottom: 2rem;\n   }\n   \n   .search-icon {\n       position: absolute;\n       left: 20px;\n       top: 50%;\n       transform: translateY(-50%);\n       color: #0C6983;\n       font-size: 1.2rem;\n       z-index: 10;\n   }\n   \n   .search-input {\n       padding-left: 55px;\n       padding-right: 20px;\n       padding-top: 15px;\n       padding-bottom: 15px;\n       border: 2px solid #dbecf1;\n       border-radius: 10px;\n       font-size: 1rem;\n       transition: border-color 0.3s ease, box-shadow 0.3s ease;\n   }\n   \n   .search-input:focus {\n       border-color: #1d8b9a;\n       box-shadow: 0 0 0 0.2rem rgba(29, 139, 154, 0.15);\n       outline: none;\n   }\n   \n   .search-input::placeholder {\n       color: #6c757d;\n   }\n   \n   /* Case Study Card Animation */\n   .case-study-card {\n       transition: opacity 0.3s ease, transform 0.3s ease;\n   }\n   \n   .case-study-card.hidden {\n       display: none;\n   }\n   \n   /* Pagination Styles */\n   .pagination {\n       margin-top: 2rem;\n       gap: 8px;\n       align-items: center;\n   }\n\n   .pagination .page-link {\n       display: flex;\n       align-items: center;\n       justify-content: center;\n       min-width: 48px;\n       height: 48px;\n       padding: 0 8px;\n       margin: 0;\n       color: #344054;\n       background-color: #ffffff;\n       border: 1px solid #e4e7ec;\n       border-radius: 12px;\n       font-family: \"DM Sans\", sans-serif;\n       font-size: 16px;\n       font-weight: 500;\n       transition: all 0.2s ease;\n   }\n\n   .pagination .page-link:hover {\n       background-color: #f2f7f9;\n       border-color: #cfe3e9;\n       color: #0C6983;\n   }\n\n   .pagination .page-item.active .page-link {\n       background-color: #0C6983;\n       border-color: #0C6983;\n       color: #ffffff;\n   }\n\n    .pagination .page-item.disabled .page-link {\n        color: #c4c9d4;\n        pointer-events: none;\n        background-color: #ffffff;\n        border-color: #eceef2;\n    }\n\n    /* Ellipsis gap - bordered box like the number buttons */\n    .pagination .page-item.ellipsis .page-link {\n        color: #667085;\n        background-color: #ffffff;\n        border: 1px solid #e4e7ec;\n        letter-spacing: 1px;\n        pointer-events: none;\n    }\n\n    /* Prev / Next arrows */\n    .pagination .page-item.nav-arrow .page-link {\n        color: #1a1a1a;\n        background-color: #f2f4f7;\n        border-color: #eceef2;\n        font-size: 16px;\n    }\n    .pagination .page-item.nav-arrow .page-link:hover {\n        background-color: #e9edf2;\n        color: #0C6983;\n    }\n    .pagination .page-item.nav-arrow.disabled .page-link {\n        color: #c4c9d4;\n        background-color: #ffffff;\n    }\n    \n    /* Hero Section — the page background image now runs behind it, see .cs-page-bg */\n    .case-studies-hero {\n        background: transparent;\n        padding: 40px 20px 48px !important;\n        margin-top: 0;\n        position: relative;\n    }\n    .case-studies-hero .breadcrumb {\n        margin-bottom: 0;\n        font-family: \"DM Sans\", sans-serif;\n        font-size: 15px;\n        padding-top: 80px;\n    }\n    .case-studies-hero .breadcrumb a {\n        color: #A5A9B1;\n        text-decoration: none;\n    }\n    .case-studies-hero .breadcrumb-item.active {\n        color: #f1f1f1;\n        font-weight: 600;\n    }\n    .case-studies-hero .breadcrumb-item + .breadcrumb-item::before {\n        color: #ffffff;\n    }\n    .case-studies-hero .hero-content {\n        padding-top: 36px;\n    }\n    .case-studies-hero .cs-title {\n        font-family: \"DM Sans\", sans-serif;\n        font-weight: 700;\n        font-size: 56px;\n        letter-spacing: -1px;\n        color: #ffffff;\n        margin-bottom: 12px;\n    }\n    .case-studies-hero .cs-subtitle {\n        font-family: \"DM Sans\", sans-serif;\n        font-size: 18px;\n        color: #b8c4cf;\n        margin-bottom: 28px;\n    }\n    .case-studies-hero .hero-tour-btn {\n        position: relative;\n        overflow: hidden;\n        font-family: \"DM Sans\", sans-serif;\n        font-size: 15px;\n        font-weight: 500;\n        color: #ffffff;\n        padding: 12px 30px;\n        border-radius: 999px;\n        background: rgba(129, 129, 129, 0.12);\n        border: none;\n        -webkit-backdrop-filter: blur(6px);\n        backdrop-filter: blur(6px);\n        transition: background 0.2s ease;\n        cursor: pointer;\n    }\n    .case-studies-hero .hero-tour-btn:hover {\n        background: rgba(85, 85, 85, 0.22);\n    }\n    /* Diagonal gradient glass border (matches promise-theory / feature pages) */\n    .case-studies-hero .hero-tour-btn::before {\n        content: \"\";\n        position: absolute;\n        inset: 0;\n        border-radius: inherit;\n        padding: 1px;\n        background: linear-gradient(\n            145deg,\n            rgba(255, 255, 255, 0.5) 0%,\n            rgba(255, 255, 255, 0.04) 45%,\n            rgba(255, 255, 255, 0.04) 55%,\n            rgba(255, 255, 255, 0.35) 100%\n        );\n        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);\n                mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);\n        -webkit-mask-composite: xor;\n                mask-composite: exclude;\n        pointer-events: none;\n    }\n    .case-studies-hero .hero-search {\n        position: relative;\n        overflow: hidden;\n        max-width: 640px;\n        margin: 70px auto 0;\n        border-radius: 30px;\n    }\n    .case-studies-hero .hero-search .search-icon {\n        position: absolute;\n        left: 24px;\n        top: 50%;\n        transform: translateY(-50%);\n        color: #d7dee5;\n        font-size: 16px;\n        pointer-events: none;\n    }\n  .case-studies-hero .hero-search input {\n    width: 100%;\n    height: 56px;\n    padding: 0 24px 0 54px;\n    border-radius: 30px;\n    border: 1px solid rgba(255, 255, 255, 0.25);\n    background: rgb(7 7 7 / 14%);\n    -webkit-backdrop-filter: blur(8px);\n    backdrop-filter: blur(8px);\n    color: #ffffff;\n    font-family: \"DM Sans\", sans-serif;\n    font-size: 16px;\n    box-shadow: none;\n    outline: none;\n}\n    .case-studies-hero .hero-search input::placeholder {\n        color: #d7dee5;\n        opacity: 1;\n    }\n    .case-studies-hero .hero-search input:focus {\n        border-color: rgba(184, 184, 184, 0.5);\n        background: rgba(51, 51, 51, 0.2);\n        color: #eeeeee;\n    }\n    .pagination .page-item:first-child .page-link,\n.pagination .page-item:last-child .page-link {\n    border-radius: 12px;\n}\n\n\n    @media (max-width: 768px) {\n        .case-studies-hero {\n            padding: 30px 15px 70px !important;\n        }\n        .case-studies-hero .cs-title {\n            font-size: 40px;\n            padding-top: 52px;\n        }\n        .case-studies-hero .cs-subtitle {\n            font-size: 16px;\n        }\n        .case-studies-hero .hero-search {\n            margin-top: 40px;\n        }\n    }\n\n    @media (max-width: 576px) {\n        .case-studies-hero {\n            padding: 24px 15px 56px !important;\n        }\n        .case-studies-hero .cs-title {\n            font-size: 32px;\n        }\n    }\n    \n    /* Pagination responsive improvements */\n    @media (max-width: 576px) {\n        .pagination {\n            flex-wrap: wrap;\n            justify-content: center;\n        }\n        \n        .pagination .page-item {\n            margin-bottom: 0.5rem;\n        }\n    }\n    \n    /* Card responsive improvements */\n    @media (max-width: 576px) {\n        .case-study-card {\n            margin-bottom: 1rem !important;\n        }\n        \n        .card {\n            margin-bottom: 0;\n        }\n    }\n    \n    /* Container padding responsive */\n    @media (max-width: 576px) {\n        .common-casestudies.container {\n            padding-left: 15px;\n            padding-right: 15px;\n        }\n    }\n    \n    /* Prevent horizontal scroll */\n    body {\n        overflow-x: hidden;\n    }\n    \n    /* Image responsive */\n    .card-img-top {\n        max-width: 100%;\n        height: auto;\n    }\n    \n    /* Footer responsive */\n    @media (max-width: 768px) {\n        #footer .row.second-row .col {\n            margin-bottom: 2rem;\n        }\n        \n        #footer .row.align-items-center {\n            text-align: center;\n        }\n        \n        #footer .col-md-4.text-md-end {\n            text-align: center !important;\n            margin-top: 2rem !important;\n        }\n        \n        #footer .d-flex.justify-content-md-end {\n            justify-content: center !important;\n        }\n    }\n    \n    /* Breadcrumb responsive */\n    @media (max-width: 576px) {\n        .breadcrumb {\n            font-size: 0.85rem;\n        }\n        \n        .breadcrumb-item {\n            padding: 0.25rem 0.5rem;\n        }\n    }\n.card{\n    border: none;\n     box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);\n    height: 100%;\n    border-radius: 10px;\n    display: flex;\n    flex-direction: column;\n}\n.card:hover{\n     box-shadow: 0 0 20px rgba(0, 0, 0, 0.15);\n}\n.card .card-body {\n    display: flex;\n    flex-direction: column;\n    flex: 1;\n}\n.card-img-top {\n    height: 250px;\n    object-fit: cover;\n    width: 100%;\n    border-radius: 16px;\n}\n.card-title{\n    font-family: \"DM Sans\", sans-serif;\n    font-size: 18px;\n    color: #495057;\n    padding: 10px 0px;\n}\n.card .card-text {\n    padding-bottom: 5px;\n}\n.badge.bg-primary {\n    color: #0C6983; \n    background-color: #eaf9fd !important;\n    border-radius: 0.375rem;\n    padding: 0.5em 1.6em;\n    font-size: 0.75rem;\n    font-weight: 700;\n    line-height: 1;\n    text-align: center;\n    display: inline-block;\n    transition: background-color 0.2s ease, color 0.2s ease;\n}\n.btn-outline-primary {\n    color: #0C6983 !important;\n    border: 0;\n    /* border-color: #0C6983 !important; */\n    background-color: transparent;\n    /* border-width: 2px; */\n    /* border-radius: 0.375rem; */\n    /* padding: 0.5rem -0.75rem; */\n    padding: 3px 7px;\n    font-size: 1rem;\n    font-weight: 500;\n    line-height: 1.5;\n    text-align: left;\n    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;\n    margin-top: auto;\n    margin-bottom: 10px;\n}\n.btn-outline-primary:hover {\n    color: #0C6983 !important;\n    background-color: transparent !important;\n    text-decoration: underline;\n   \n}\n.bi {\n    display: inline-block;\n    font-size: 1.25rem;\n    vertical-align: middle;\n    color: #0C6983 !important;\n    transition: color 0.2s ease;\n    padding: 1px 6px;\n}\n\n/* Tablet and below */\n@media (max-width: 992px) {\n    .card-title {\n        font-size: 20px;\n    }\n}\n\n@media (max-width: 768px) {\n    .search-input {\n        font-size: 0.9rem;\n        padding-left: 50px;\n        padding-top: 12px;\n        padding-bottom: 12px;\n    }\n    \n    .search-icon {\n        left: 15px;\n        font-size: 1rem;\n    }\n    \n    .card-img-top {\n        height: 200px;\n    }\n    \n    .card-title {\n        font-size: 18px;\n        padding: 8px 0px;\n    }\n    \n    .btn-outline-primary {\n        font-size: 0.9rem;\n        padding: 5px 10px;\n    }\n    \n    .pagination .page-link {\n        min-width: 44px;\n        height: 44px;\n        font-size: 0.95rem;\n        border-radius: 11px;\n    }\n    \n    section[style*=\"padding: 80px\"] {\n        padding: 40px 20px !important;\n    }\n}\n\n/* Mobile */\n@media (max-width: 576px) {\n    .search-container {\n        margin-bottom: 1.5rem;\n    }\n    \n    .search-input {\n        font-size: 0.85rem;\n        padding-left: 45px;\n        padding-top: 10px;\n        padding-bottom: 10px;\n    }\n    \n    .search-icon {\n        left: 12px;\n        font-size: 0.9rem;\n    }\n    \n    .card-img-top {\n        height: 180px;\n    }\n    \n    .card-title {\n        font-size: 16px;\n        padding: 6px 0px;\n        line-height: 1.4;\n    }\n    \n    .btn-outline-primary {\n        font-size: 0.85rem;\n        padding: 4px 8px;\n        margin-bottom: 8px;\n    }\n    \n    .pagination {\n        margin-top: 1.5rem;\n    }\n    \n    .pagination .page-link {\n        min-width: 42px;\n        height: 42px;\n        font-size: 0.9rem;\n        border-radius: 10px;\n    }\n    \n    .common-casestudies {\n        padding-left: 15px;\n        padding-right: 15px;\n    }\n    \n    section[style*=\"padding: 80px\"] {\n        padding: 30px 15px !important;\n    }\n    \n    .main-location-head {\n        font-size: 24px !important;\n    }\n    \n    .sub-title-1 {\n        font-size: 14px !important;\n    }\n}\n\n/* Extra small devices */\n@media (max-width: 400px) {\n    .card-img-top {\n        height: 160px;\n    }\n    \n    .card-title {\n        font-size: 15px;\n    }\n    \n    .btn-outline-primary {\n        font-size: 0.8rem;\n    }\n    \n    .pagination .page-link {\n        min-width: 38px;\n        height: 38px;\n        font-size: 0.85rem;\n        border-radius: 10px;\n    }\n}\n\n/* ==========================================================================\n   Dark theme over the shared portalbg.webp background.\n   Everything is scoped to .cs-page-bg. That matters twice over: these rules\n   live in a page \\3c style> block that loads AFTER the stylesheets, and generic\n   selectors like .card / .btn-outline-primary / .pagination would otherwise\n   fight with alert-policy.css, which 40 pages share.\n   ========================================================================== */\n.cs-page-bg {\n    position: relative;\n    /* flow-root establishes a block formatting context so the 3rem bottom\n       margin from .common-casestudies (Bootstrap my-5) cannot collapse out of\n       the wrapper — without it the image stops short and the body's white\n       shows as a band above the footer. */\n    display: flow-root;\n    background-color: #071823;\n    background-image: url('/Images/portalbg.webp');\n    background-repeat: no-repeat;\n    background-position: center center;\n    background-size: cover;\n    background-attachment: fixed;\n}\n\n/* iOS/Android Safari ignore fixed attachment — fall back to a scrolling cover */\n@media (max-width: 991px) {\n    .cs-page-bg {\n        background-attachment: scroll;\n        background-position: center top;\n    }\n}\n\n/* Case study cards — site glass recipe */\n.cs-page-bg .card {\n    background: linear-gradient(145deg, rgba(148, 163, 184, 0.14) 0%, rgba(148, 163, 184, 0.04) 100%);\n    -webkit-backdrop-filter: blur(12px) saturate(140%);\n            backdrop-filter: blur(12px) saturate(140%);\n    border: 1px solid rgba(255, 255, 255, 0.18);\n    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);\n}\n.cs-page-bg .card:hover {\n    border-color: rgba(115, 253, 255, 0.35);\n    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);\n}\n.cs-page-bg .card-title {\n    color: #ffffff;\n}\n.cs-page-bg .card .card-text {\n    color: #cbd5e1;\n}\n/* \"View Case Study\" link + its external-link glyph */\n.cs-page-bg .btn-outline-primary,\n.cs-page-bg .btn-outline-primary:hover,\n.cs-page-bg .bi {\n    color: #22d3ee !important;\n}\n.cs-page-bg .badge.bg-primary {\n    color: #73FDFF;\n    background-color: rgba(115, 253, 255, 0.12) !important;\n}\n\n/* Pagination — every state was a white/near-white pill */\n.cs-page-bg .pagination .page-link {\n    background-color: rgba(255, 255, 255, 0.06);\n    border-color: rgba(255, 255, 255, 0.16);\n    color: #cbd5e1;\n}\n.cs-page-bg .pagination .page-link:hover {\n    background-color: rgba(115, 253, 255, 0.14);\n    border-color: rgba(115, 253, 255, 0.35);\n    color: #73FDFF;\n}\n.cs-page-bg .pagination .page-item.active .page-link {\n    background-color: #0C6983;\n    border-color: #0C6983;\n    color: #ffffff;\n}\n.cs-page-bg .pagination .page-item.disabled .page-link,\n.cs-page-bg .pagination .page-item.nav-arrow.disabled .page-link {\n    background-color: rgba(255, 255, 255, 0.04);\n    border-color: rgba(255, 255, 255, 0.10);\n    color: #64748b;\n}\n.cs-page-bg .pagination .page-item.ellipsis .page-link,\n.cs-page-bg .pagination .page-item.nav-arrow .page-link {\n    background-color: rgba(255, 255, 255, 0.06);\n    border-color: rgba(255, 255, 255, 0.16);\n    color: #cbd5e1;\n}\n.cs-page-bg .pagination .page-item.nav-arrow .page-link:hover {\n    background-color: rgba(115, 253, 255, 0.14);\n    color: #73FDFF;\n}\n\n/* Bootstrap's .text-muted is #6c757d — unreadable on the dark image */\n.cs-page-bg .text-muted {\n    color: #94a3b8 !important;\n}\n\n/* Card footer: \"View Case Study\" on left, published date on right */\n.cs-page-bg .case-study-card-footer {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 12px;\n    margin-top: auto;\n    margin-bottom: 10px;\n}\n.cs-page-bg .case-study-card-footer .btn-outline-primary {\n    margin-top: 0;\n    margin-bottom: 0;\n    padding-left: 0;\n    padding-right: 0;\n    white-space: nowrap;\n}\n.cs-page-bg .case-study-date {\n    color: #94a3b8;\n    font-family: \"DM Sans\", sans-serif;\n    font-size: 0.875rem;\n    font-weight: 500;\n    line-height: 1.5;\n    white-space: nowrap;\n    flex-shrink: 0;\n}\n@media (max-width: 576px) {\n    .cs-page-bg .case-study-card-footer {\n        margin-bottom: 8px;\n    }\n    .cs-page-bg .case-study-date {\n        font-size: 0.8rem;\n    }\n}\n    " }} />
      <link rel="stylesheet" href="/site/css/case-study-footer.css" />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      {" "}
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-Case-Studies">
      {" "}
      {" "}
      {" "}
      {" "}
      <div className="cs-page-bg">
        {" "}
        <section className="case-studies-hero">
          {" "}
          <div className="container-fluid px-0">
            {" "}
            <div className="container">
              {" "}
              <nav aria-label="breadcrumb">
                {" "}
                <ol className="breadcrumb">
                  {" "}
                  <li className="breadcrumb-item">
                    <a href="/">
                      <i className="fa-solid fa-house"></i>
                      {" Home"}
                    </a>
                  </li>
                  {" "}
                  <li className="breadcrumb-item active" aria-current="page">
                    Case Studies
                  </li>
                  {" "}
                </ol>
                {" "}
              </nav>
              {" "}
              <div className="row">
                {" "}
                <div className="col text-center hero-content">
                  {" "}
                  <h1 className="cs-title">
                    {"Customer Case Studies & Success Stories"}
                  </h1>
                  {" "}
                  <p className="cs-subtitle">
                    Stories of Strategic Impact
                  </p>
                  {" "}
                  <button type="button" className="hero-tour-btn" title="Schedule a Demo" data-lx-onclick="openGCalPopup();return false;">
                    {" Take a Product Tour "}
                  </button>
                  {" "}
                  <div className="hero-search">
                    {" "}
                    <i className="fa-solid fa-magnifying-glass search-icon"></i>
                    {" "}
                    <input type="text" id="caseStudySearch" className="form-control search-input" placeholder="Search case studies..." aria-label="Search case studies" />
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        <div className="container my-5 common-casestudies">
          {" "}
          {" "}
          <div id="caseStudiesContainer">
            {" "}
            <div className="row gy-3">
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Scaling Intelligent Observability with Scout and Broadcom NetOps">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/Case-study-1-meta.jpg" className="card-img-top" alt="Network reliability" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Scaling Intelligent Observability with Scout and Broadcom NetOps
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/Network%20Reliability-Case-study.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Aug 12, 2024
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Unifying AI and Observability with Scout and Broadcom NetOps at Coty">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/Case-study-2-meta.jpg" className="card-img-top" alt="Process efficiency" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      {"Unifying AI and Observability with Scout and Broadcom NetOps at Coty "}
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/IT%20Operations-Case-study.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Aug 12, 2024
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Optimizing Application Performance for a Financial Services Firm">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/Case-study-3-meta.jpg" className="card-img-top" alt="Performance enhancement" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Optimizing Application Performance for a Financial Services Firm
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/Application%20Performance-Case-study.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Aug 12, 2024
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Reducing Downtime for a Manufacturing Company">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/Case-study-4-meta.jpg" className="card-img-top" alt="Reducing interruptions" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Reducing Downtime for a Manufacturing Company
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/SecuringHealthcareCaseStudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Aug 12, 2024
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Improving Customer Experience for an E-Commerce Platform">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/Case-study-5-meta.jpg" className="card-img-top" alt="Consumers satisfaction" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Improving Customer Experience for an E-Commerce Platform
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/Customer%20Experience-Case-study.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Aug 12, 2024
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Accelerating Retail MTTR with Scout and Dynatrace">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/Case-study-6-meta.jpg" className="card-img-top" alt="Accelerating Retail MTTR" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      {"Accelerating Retail MTTR with Scout and Dynatrace "}
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/MTTRScoutITAiCaseStudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Nov 24, 2025
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Eliminating NOC Noise at a Tier‑1 Telco with Scout and Splunk">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/Case-study-7-meta.jpg" className="card-img-top" alt="Application reliability" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Eliminating NOC Noise at a Tier‑1 Telco with Scout and Splunk
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/EliminatingNOCCaseStudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Dec 3, 2025
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Fortune 200 Reliability with Scout + Broadcom NetOps">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/Case-study-8-meta.jpg" className="card-img-top" alt="Fortune 200 Reliability" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Fortune 200 Reliability with Scout + Broadcom NetOps
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/Fortune200Reliability.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Dec 19, 2025
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title={"E-Commerce Reliability Across AWS, Azure & GCP"}>
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/Case-study-9-meta.jpg" className="card-img-top" alt="E-Commerce Reliability" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      {"E-Commerce Reliability Across AWS, Azure & GCP"}
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/ECommerceResilienceCaseStudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Jan 8, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Automating Incident Response for Global Logistics with Scout and AppNeta">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/Case-study-10-meta.jpg" className="card-img-top" alt="Automating Incident Response for Global Logistics" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Automating Incident Response for Global Logistics with Scout and AppNeta
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/GlobalLogisticCaseStudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Jan 15, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Reducing Downtime by 45% with Predictive Reliability Analytics">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/RPICaseStudyMetaImage.jpg" className="card-img-top" alt="Laptop showing AI-driven reliability and downtime analytics with performance charts and scoring metrics, viewed in a high-tech data center with layered digital network visualizations." style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Reducing Downtime by 45% with Predictive Reliability Analytics
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/ReliabilityAnalyticsCaseStudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Jan 22, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Transforming Multi-Cloud Visibility for a Global Retail Enterprise">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/metaimagecasestudy2.png" className="card-img-top" alt="Transforming Multi-Cloud Visibility for a Global Retail Enterprise" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Transforming Multi-Cloud Visibility for a Global Retail Enterprise
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/MultiCloudVisibilityCaseStudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Feb 4, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Taking Customer Experience to the Next Level with Reliability Intelligence">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/metaimagecasestudy3.jpg" className="card-img-top" alt="Reliability Intelligence" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Taking Customer Experience to the Next Level with Reliability Intelligence
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/CXReliabilityIntelligenceCaseStudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Feb 19, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Cutting Monitoring Costs by 30% with a Unified Observability Platform">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/metaimagecasestudy4RPI.jpg" className="card-img-top" alt="Unified Observability Platform" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Cutting Monitoring Costs by 30% with a Unified Observability Platform
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/unifiedobservabilityplatformcasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Feb 19, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Empowering MSPs to Deliver SLA-Driven Reliability Insights to Clients">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-rpi-case-study-5.jpg" className="card-img-top" alt="MSPs to Deliver SLA-Driven Reliability" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Empowering MSPs to Deliver SLA-Driven Reliability Insights to Clients
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/sladrivenreliabilitycasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Feb 23, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Improving IT Reliability Reporting for a Financial Institution">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-rpi-case-study-6.jpg" className="card-img-top" alt="Improving IT Reliability Reporting" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Improving IT Reliability Reporting for a Financial Institution
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/itreliabilityreporting.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Feb 26, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Achieving Predictive Maintenance in Manufacturing Using AI Observability">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-rpi-case-study-7.jpg" className="card-img-top" alt="Achieving Predictive Maintenance" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Achieving Predictive Maintenance in Manufacturing Using AI Observability
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/predictivemaintenancecasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Mar 2, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Getting Cloud Migration Right with Scout: Turning Reliability into a Business Advantage">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-rpi-case-study-8.jpg" className="card-img-top" alt="Getting Cloud Migration Right" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Getting Cloud Migration Right with Scout: Turning Reliability into a Business Advantage
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/cloudmigrationcasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Mar 16, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Strengthening Business Continuity with Reliability Intelligence Index (RI²)">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-rpi-case-study-9.jpg" className="card-img-top" alt="Strengthening Business Continuity with Reliability Intelligence Index (RI²)" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Strengthening Business Continuity with Reliability Intelligence Index (RI²)
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/strengtheningbusinesscasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Mar 24, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="From Chaos to Clarity: How a Telecom Giant Simplified IT Operations with AI">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-rpi-case-study-10.jpg" className="card-img-top" alt="From Chaos to Clarity" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      From Chaos to Clarity: How a Telecom Giant Simplified IT Operations with AI
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/chaostoclaritycasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Mar 30, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="How Event Intelligence System Cut Alert Noise by 97%">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-eis-case-study-1.png" className="card-img-top" alt="How Event Intelligence System Cut Alert Noise by 97%" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      How Event Intelligence System Cut Alert Noise by 97%
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/eiscutalertcasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        May 14, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Event Intelligence System: Reduce MTTR for Global NOC">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-eis-case-study-2.jpeg" className="card-img-top" alt="Event Intelligence System: Reduce MTTR for Global NOC" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Event Intelligence System: Reduce MTTR for Global NOC
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/eisreducemttr.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        May 18, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Event Intelligence System Unifies Hybrid Cloud for Major Bank">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-eis-case-study-3.png" className="card-img-top" alt="Event Intelligence System Unifies Hybrid Cloud for Major Bank" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Event Intelligence System Unifies Hybrid Cloud for Major Bank
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/eishybridcloudcasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        May 21, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Event Intelligence Systems Fix Multi-Vendor Monitoring">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-eis-case-study-4.png" className="card-img-top" alt="Event Intelligence Systems Fix Multi-Vendor Monitoring" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Event Intelligence Systems Fix Multi-Vendor Monitoring
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/eismultivendorcasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        May 27, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Event Intelligence Systems Ensure Reliability for Retail">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-eis-case-study-5.png" className="card-img-top" alt="Event Intelligence Systems Ensure Reliability for Retail" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Event Intelligence Systems Ensure Reliability for Retail
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/eisreliabilityretailcasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Jun 1, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Agentic AI Event Intelligence System for Telecom NOC">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-eis-case-study-6.jpeg" className="card-img-top" alt="Agentic AI Event Intelligence System for Telecom NOC" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Agentic AI Event Intelligence System for Telecom NOC
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/eistelecomnoccasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Jun 3, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="GenAI Event Intelligence Systems Transform Healthcare IT">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-eis-case-study-7.png" className="card-img-top" alt="GenAI Event Intelligence Systems Transform Healthcare IT" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      GenAI Event Intelligence Systems Transform Healthcare IT
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/genaieishealthcarecasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Jun 11, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Event Intelligence Systems Prevent Outages for FinTech">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-eis-case-study-8.webp" className="card-img-top" alt="Event Intelligence Systems Prevent Outages for FinTech" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Event Intelligence Systems Prevent Outages for FinTech
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/eisfintechcasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Jun 17, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Event Intelligence Systems Drive ROI for Manufacturing">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-eis-case-study-9.png" className="card-img-top" alt="Event Intelligence Systems Drive ROI for Manufacturing" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Event Intelligence Systems Drive ROI for Manufacturing
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/eisroicasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Jun 24, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Event Intelligence Systems: From 50 Tools to One Platform">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-eis-case-study-10.webp" className="card-img-top" alt="Event Intelligence Systems: From 50 Tools to One Platform" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Event Intelligence Systems: From 50 Tools to One Platform
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/eistoolstoplatformcasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Jul 2, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Stopping agent drift with Promise Theory governance">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-promise-theory-case-study-1.webp" className="card-img-top" alt="Stopping agent drift with Promise Theory governance" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Stopping agent drift with Promise Theory governance
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/agentdriftpromisetheorycasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Jul 22, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Preventing deceptive agents with Promise Theory validation">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-promise-theory-case-study-2.webp" className="card-img-top" alt="AI-powered contract management dashboard with robotic hand, digital agreement, and compliance analytics" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Preventing deceptive agents with Promise Theory validation
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/deceptiveagentspromisetheorycasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Aug 4, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Coordinating Multi-Agents with Promise Theory">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-promise-theory-case-study-3.webp" className="card-img-top" alt="Left: AI agents wired to a single overloaded orchestrator with error warnings. Right: Scout's Promise Engine verifying each agent handoff with a checkmark before work proceeds." style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Coordinating Multi-Agents with Promise Theory
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/multiagentpromisethoerycasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Aug 7, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Scaling Swarm Agents Using Promise Theory">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-promise-theory-case-study-4.webp" className="card-img-top" alt="Scaling Swarm Agents Using Promise Theory" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Scaling Swarm Agents Using Promise Theory
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/swarmagentpromisetheorycasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Aug 25, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="ISO/IEC 42001 Compliance with Promise Theory">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-promise-theory-case-study-5.webp" className="card-img-top" alt="ISO/IEC 42001 Compliance with Promise Theory" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      ISO/IEC 42001 Compliance with Promise Theory
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/iso42001promisetheorycasestudy.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Sep 1, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="From Alert Noise to Governed Escalation">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-promise-theory-case-study-6.webp" className="card-img-top" alt="From Alert Noise to Governed Escalation" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      From Alert Noise to Governed Escalation
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/governed-escalation-case-study.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Sep 15, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Building Trust in AI Agents with Promise Theory Benefits">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-promise-theory-case-study-7.webp" className="card-img-top" alt="Building Trust in AI Agents with Promise Theory Benefits" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Building Trust in AI Agents with Promise Theory Benefits
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/building-trust-ai-agents-promise-theory-benefits.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Sep 17, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Standardizing Agent Accountability with Promise Theory">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-promise-theory-case-study-8.webp" className="card-img-top" alt="AI agent accountability with Promise Theory governance and traceable commitments." style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Standardizing Agent Accountability with Promise Theory
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/standardizing-agent-accountability-promise-theory.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Sep 24, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Governed AI for Payment Exceptions">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-agent-studio-case-study-1.webp" className="card-img-top" alt="Governed AI agents for financial services payment exception workflow" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Governed AI for Payment Exceptions
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/governed-ai-agents-financial-services.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Oct 26, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Trusted AI Knowledge Agents for Healthcare">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-agent-studio-case-study-2.webp" className="card-img-top" alt="Scout Agentics case studies highlighting AI monitoring, observability, AI agent governance, and enterprise reliability" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Trusted AI Knowledge Agents for Healthcare
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/trusted-ai-knowledge-agents-healthcare.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Oct 28, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="Multi-Agent AI for Insurance Claims Review">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-agent-studio-case-study-3.webp" className="card-img-top" alt="Multi-agent AI organizing evidence for insurance claims review with human oversight" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      Multi-Agent AI for Insurance Claims Review
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/multi-agent-ai-insurance-claims-review.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Nov 6, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="AI for Legal Document Review: Keeping Lawyers in Control">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-agent-studio-case-study-4.webp" className="card-img-top" alt="AI for Legal Document Review: Keeping Lawyers in Control" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      AI for Legal Document Review: Keeping Lawyers in Control
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/auditable-ai-agents-legal-document-review.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Nov 17, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <div className="col-lg-4 col-md-6 mb-3 case-study-card" data-search-title="AI Workflow Automation in Manufacturing">
                {" "}
                <div className="card">
                  {" "}
                  <img src="/Images/case-studies/meta-image-agent-studio-case-study-5.webp" className="card-img-top" alt="AI Workflow Automation in Manufacturing" style={{"padding":"10px"}} loading="lazy" />
                  {" "}
                  <div className="card-body">
                    {" "}
                    <p className="card-title">
                      AI Workflow Automation in Manufacturing
                    </p>
                    {" "}
                    <div className="case-study-card-footer">
                      {" "}
                      <a href="/ai-workflow-automation-manufacturing.html" className="btn btn-outline-primary" target="_blank">
                        {"View Case Study  "}
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </a>
                      {" "}
                      <span className="case-study-date">
                        Dec 1, 2026
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {" "}
          <nav aria-label="Case studies pagination" id="paginationContainer" style={{"display":"none"}}>
            {" "}
            <ul className="pagination justify-content-center mt-4" id="paginationList">
              {" "}
              {" "}
            </ul>
            {" "}
          </nav>
          {" "}
          {" "}
          <div id="noResultsMessage" className="text-center mt-5" style={{"display":"none"}}>
            {" "}
            <p className="text-muted">
              No case studies found matching your search.
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      {" "}
      {" "}
      {" "}
      </main>
      <SiteFooter />
      {" "}
      {" "}
      <div className="sticky-contact-button">
        {" "}
        <button className="sticky-button" data-lx-onclick="openGCalPopup();return false;">
          Book a Demo
        </button>
        {" "}
      </div>
      {" "}
      {" "}
      <div id="gotoTop" className="show" style={{"display":"block"}}>
        <i className="fa-solid fa-arrow-up"></i>
      </div>
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      {" "}
      <noscript dangerouslySetInnerHTML={{ __html: "<iframe src=\"https://www.googletagmanager.com/ns.html?id=GTM-NVPV983V\"\n    height=\"0\" width=\"0\" style=\"display:none;visibility:hidden\"></iframe>" }} />
      {" "}
      {" "}
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      {" "}
      <RevealOnScroll auto />
      <LegacyRuntime scripts={scripts} />
    </>
  );
}
