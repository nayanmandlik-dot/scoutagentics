import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import FeatureHighlights from '../../../../components/sections/FeatureHighlights';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Product Showdown: Compare and Choose',
  description: "Compare Scout's cloud monitoring features, pricing, and performance against alternatives to find the best observability solution for your IT team.",
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/Product-Compare.html' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/Product-compare.css" />
      <link rel="stylesheet" href="/site/css/media.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-Product-Compare">
      
      <section className="py-5">
        <div className="container py-5">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/" style={{"color":"#6d6b6b","textDecoration":"none"}}>
                  <i className="fa-solid fa-house"></i>
                  Home
                </a>
              </li>
              <li className="breadcrumb-item active" aria-current="page" style={{"color":"#000000"}}>
                Compare
              </li>
            </ol>
          </nav>
        </div>
      </section>
      <section style={{"backgroundColor":"#1D8B9A","padding":"80px","marginTop":"-70px"}}>
        <div className="container">
          <div className="row mt-4">
            <div className="col text-center">
              <div>
                <h2 style={{"fontFamily":"DM Sans","fontWeight":"700","fontSize":"50px","color":"white","wordSpacing":"-2px"}}>
                  Compare
                </h2>
                <p style={{"fontFamily":"Plus Jakarta Sans","fontWeight":"400","fontSize":"18px","color":"white","lineHeight":"150%","paddingTop":"24px"}}>
                  See how Scout compares to other applications
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5" style={{"marginTop":"0px"}}>
        <div className="container py-5">
          <span style={{"fontFamily":"DM Sans","fontWeight":"500","fontSize":"30px","color":"#1D8B9A","wordSpacing":"-2px","lineHeight":"120%","marginBottom":"20px"}}>
            Compare
          </span>
          <div className="table-responsive" style={{"marginTop":"40px"}}>
            <table className="table">
              <colgroup>
                <col style={{"width":"33.33%"}} />
                <col style={{"width":"33.33%"}} />
                <col style={{"width":"33.33%"}} />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">
                    Feature Name
                  </th>
                  <th scope="col">
                    <img src="/Images/Product-check/Scoutit.svg" alt="ScoutIT-AI" className="img-fluid" />
                  </th>
                  <th scope="col">
                    <img src="/Images/Product-check/ThousandsEyes.svg" alt="ThousandEyes" className="img-fluid" />
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    Feature Specifics
                  </th>
                  <td>
                    <img src="/Images/Product-check/product_available.svg" alt="Feature available" className="img-fluid" />
                  </td>
                  <td>
                    <img src="/Images/Product-check/Not_available.svg" alt="Feature not available" className="img-fluid" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Feature Specifics
                  </th>
                  <td>
                    <img src="/Images/Product-check/product_available.svg" alt="Feature available" className="img-fluid" />
                  </td>
                  <td>
                    <img src="/Images/Product-check/Not_available.svg" alt="Feature not available" className="img-fluid" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Feature Specifics
                  </th>
                  <td>
                    <img src="/Images/Product-check/product_available.svg" alt="Feature available" className="img-fluid" />
                  </td>
                  <td>
                    <img src="/Images/Product-check/Not_available.svg" alt="Feature not available" className="img-fluid" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Feature Specifics
                  </th>
                  <td>
                    <img src="/Images/Product-check/product_available.svg" alt="Feature available" className="img-fluid" />
                  </td>
                  <td>
                    <img src="/Images/Product-check/Not_available.svg" alt="Feature not available" className="img-fluid" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Feature Specifics
                  </th>
                  <td>
                    <img src="/Images/Product-check/product_available.svg" alt="Feature available" className="img-fluid" />
                  </td>
                  <td>
                    <img src="/Images/Product-check/Not_available.svg" alt="Feature not available" className="img-fluid" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Feature Specifics
                  </th>
                  <td>
                    <img src="/Images/Product-check/product_available.svg" alt="Feature available" className="img-fluid" />
                  </td>
                  <td>
                    <img src="/Images/Product-check/Not_available.svg" alt="Feature not available" className="img-fluid" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Feature Specifics
                  </th>
                  <td>
                    <img src="/Images/Product-check/product_available.svg" alt="Feature available" className="img-fluid" />
                  </td>
                  <td>
                    <img src="/Images/Product-check/Not_available.svg" alt="Feature not available" className="img-fluid" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Feature Specifics
                  </th>
                  <td>
                    <img src="/Images/Product-check/product_available.svg" alt="Feature available" className="img-fluid" />
                  </td>
                  <td>
                    <img src="/Images/Product-check/Not_available.svg" alt="Feature not available" className="img-fluid" />
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Feature Specifics
                  </th>
                  <td>
                    <img src="/Images/Product-check/product_available.svg" alt="Feature available" className="img-fluid" />
                  </td>
                  <td>
                    <img src="/Images/Product-check/Not_available.svg" alt="Feature not available" className="img-fluid" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <FeatureHighlights />
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Demo
        </BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
