import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import ContactModal from '@/components/modals/ContactModal';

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
    <CaseStudyPage
      href="/Customer%20Experience-Case-study.html"
      title="Enhancing E-Commerce Customer Experience"
      subtitle="Stories of Strategic Impact"
      metadata={metadata}
      demo="Book a Demo"
      modal={<ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />}
    >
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
    </CaseStudyPage>
  );
}
