import LandingDemoButton from '../interactive/LandingDemoButton';

type Props = {
  badge: string;
  title: string;
  highlight: string;
  intro: string;
  features: string[];
  image?: string;
  mobileImageAlt?: string;
};

/** Banner at the top of the /lu/ landing pages. */
export default function LandingHero({ badge, title, highlight, intro, features, image = '/Images/Ad-marketing/hero-full.png', mobileImageAlt = 'EHR-image' }: Props) {
  return (
    <section className="banner-section">
      <div className="banner-container container lu-container">
        <div className="row">
          <div className="col-xl-7 col-lg-12 col-md-9 col-sm-12">
            <div className="banner-left">
              <div className="banner-badge">
                <div><picture><img src="/Images/Ad-marketing/Ai-badge-ad.svg" loading="lazy" className="img-fluid banner-badge-logo" alt="trophy-icon" /></picture></div>
                <p className="badge-custom">{badge}</p>
              </div>
              <h1>{title}<br /><span className="free-trial-span">{highlight}</span></h1>
              <div>
                <p className="list-heading">{intro}</p>
                <ul className="h1-subheading features-list">
                  {features.map((feature) => <li key={feature}><i className="fas fa-check-circle"></i>{feature}</li>)}
                </ul>
              </div>
            </div>
            <div className="onboarding-cta">
              <button type="button" className="btn btn-outline-primary me-2 ms-0 start-your-free-1 m-2" title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">30-Days Free Trial</button>{' '}
              <LandingDemoButton />
            </div>
            <p className="card-required mb-0">Cancel Anytime. No Credit Card Required.</p>
            <div className="image-group">
              <div className="image-container"><img src="/Images/Ad-marketing/ad-badge.svg" alt="" className="auth-img" /></div>
              <div className="vertical-line"></div>
              <div className="logo-mob"><img src="/Images/Ad-marketing/ad-trust.svg" alt="Badge 3" className="auth-img img-fluid" /></div>
            </div>
            <div className="row">
              <div className="col-10 col-md-12 p-0 pt-1">
                <div className="banner-right-mob p-0"><picture><img src={image} className="img-fluid" alt={mobileImageAlt} /></picture></div>
              </div>
            </div>
          </div>
          <div className="banner-right p-0">
            <div className="banner-right-img">
              <picture><img src={image} alt="(RPI) Score chart" className="img-fluid" /></picture>
              <div className="css-imgsupport"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
