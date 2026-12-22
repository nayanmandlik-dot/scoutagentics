import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import SiteFooter from '../../../../components/site/SiteFooter';
import CaseStudyHero from '../../../../components/sections/CaseStudyHero';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'E-Commerce Customer Experience Case Study | Scout',
  description: 'Discover how Scout boosted e-commerce customer experience with AI-driven monitoring, real-time alerts, and reliability insights for retail teams.',
  robots: 'index, follow',
  alternates: { canonical: 'https://www.scoutagentics.com/Customer%20Experience-Case-study.html' },
  openGraph: {
    title: 'Improving Customer Experience for an E-Commerce Platform',
    description: 'Discover how Scout boosted e-commerce customer experience with AI-driven monitoring, real-time alerts, and reliability insights for retail teams.',
    url: 'https://www.scoutagentics.com/CustomerExperience-Case-study.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/Case-study-5-meta.jpg',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Improving Customer Experience for an E-Commerce Platform',
    description: 'Discover how Scout boosted e-commerce customer experience with AI-driven monitoring, real-time alerts, and reliability insights for retail teams.',
    images: 'https://www.scoutagentics.com/Images/case-studies/Case-study-5-meta.jpg',
  },
  other: { title: 'E-Commerce Customer Experience Case Study | Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.5/font/bootstrap-icons.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@graph\": [\n    {\n      \"@type\": \"BreadcrumbList\",\n      \"itemListElement\": [\n        { \"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.scoutagentics.com/\" },\n        { \"@type\": \"ListItem\", \"position\": 2, \"name\": \"Improving Customer Experience for an E-Commerce Platform\" }\n      ]\n    },\n    {\n      \"@type\": \"Article\",\n      \"mainEntityOfPage\": {\n        \"@type\": \"WebPage\",\n        \"@id\": \"https://www.scoutagentics.com/Customer%20Experience-Case-study.html\"\n      },\n      \"headline\": \"E-Commerce Customer Experience Case Study | Scout\",\n      \"description\": \"Discover how Scout boosted e-commerce customer experience with AI-driven monitoring, real-time alerts, and reliability insights for retail teams.\",\n      \"image\": {\n        \"@type\": \"ImageObject\",\n        \"url\": \"https://www.scoutagentics.com/Images/case-studies/Case-study-5-meta.jpg\",\n        \"width\": 1200,\n        \"height\": 800\n      },\n      \"author\": {\n        \"@id\": \"https://www.scoutagentics.com/#organization\",\n        \"@type\": \"Organization\",\n        \"name\": \"Scout\",\n        \"url\": \"https://www.scoutagentics.com/\"\n      },\n      \"publisher\": {\n        \"@id\": \"https://www.scoutagentics.com/#organization\",\n        \"@type\": \"Organization\",\n        \"name\": \"Scout\",\n        \"logo\": {\n          \"@type\": \"ImageObject\",\n          \"url\": \"https://www.scoutagentics.com/Images/Scout.webp\"\n        }\n      },\n      \"datePublished\": \"2024-08-22\",\n      \"dateModified\": \"2026-09-23\"\n    }\n  ]\n}\n" }} />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-article" id="pg-Customer-Experience-Case-study">
      <div className="cs-page-bg">
        <CaseStudyHero
          breadcrumb="Improving Customer Experience for an E-Commerce Platform"
          title="Enhancing E-Commerce Customer Experience"
          subtitle="Stories of Strategic Impact"
          date="Aug 12, 2024"
        />
        <section className="Dashboard-overview-section">
          <div className="container">
            <div className="dashboard-title pt-3 cs-shortdesc cs-short">
              <div className="row align-items-center g-4">
                <div className="col-lg-6">
                  <h2>
                    Introduction/Background:
                  </h2>
                  <p>
                    This case study looks at an e-commerce platform with millions of users worldwide that was facing challenges in maintaining consistent application performance, leading to customer dissatisfaction and increased churn. The platform needed a solution to monitor and optimize performance, ensuring a seamless user experience.
                  </p>
                </div>
                <div className="col-lg-6">
                  <img src="/Images/case-studies/Case-study-5-meta.jpg" alt=" Hand with stylus pointing to a laptop dashboard showing Scout Reliability Advisor transforming pre-Scout device metrics into a 98.5% RPI service reliability score for AIOps, hybrid observability, and IT operations" className="sd-img" />
                </div>
              </div>
            </div>
            <div className="dashboard-title">
              <h2>
                Business Challenge/Objective:
              </h2>
              <ul>
                <li>
                  Provided Deep Application Visibility: The ecommerce company needed to ensure that its platform and applications were running smoothly to provide a positive user experience.
                </li>
                <li>
                  Reduce Customer Churn: Poor application performance was leading to customer dissatisfaction and increased churn rates.
                </li>
                <li>
                  Improve Customer Support Efficiency: The platform sought to reduce the number of inbound support calls related to application issues.
                </li>
              </ul>
            </div>
            <div className="dashboard-title">
              <h2>
                Solution/Approach:
              </h2>
              <p>
                Scout implemented its Application Management tools, providing real-time monitoring and performance analytics for the platform’s applications. Customizable alerts were set up to notify the IT team of performance issues before they could impact users. Additionally, Scout’s dashboard was used to provide the support team with real-time data, helping them resolve customer issues more efficiently.
              </p>
            </div>
            <div className="dashboard-title">
              <h2>
                Results/Outcomes:
              </h2>
              <ul>
                <li>
                  Customer Churn Reduced by 30%: Improved application performance led to a significant reduction in customer churn.
                </li>
                <li>
                  Support Calls Decreased by 25%: The enhanced monitoring and proactive issue resolution reduced the number of inbound support calls.
                </li>
                <li>
                  User Experience Improved: The platform now delivers a more consistent and reliable user experience, leading to higher customer satisfaction.
                </li>
              </ul>
            </div>
            <div className="dashboard-title">
              <h2>
                Conclusion/Impact:
              </h2>
              <p>
                The e-commerce platform has successfully improved its application performance, leading to lower churn rates and more satisfied customers. The reduced support burden has also allowed the company to focus on further enhancing the user experience.
              </p>
            </div>
          </div>
        </section>
      </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Demo
        </BookDemoButton>
      </div>
      <BackToTop alwaysVisible />
      <GtmNoScript />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
