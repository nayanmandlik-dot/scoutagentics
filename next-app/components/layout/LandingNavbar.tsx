// Generated from the live site by scripts/migrate; safe to edit by hand.


export default function LandingNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top" style={{"boxShadow":"1px -4px 10px gray"}}>
      {" "}
      <div className="container lu-container">
        {" "}
        <a className="navbar-brand">
          {" "}
          <img src="/Images/Scout.webp" alt="Logo" className="img-fluid logo mob-logo-ads" />
          {" "}
        </a>
        {" "}
        <div className="d-flex d-lg-none menubtn d-inline-block getquote-btn-ad" data-bs-toggle="modal" data-bs-target="#scrollableModal">
          {" 30-Days Free Trial "}
        </div>
        {" "}
        {" "}
        {" "}
        <div className="collapse navbar-collapse justify-content-between">
          {" "}
          <ul className="navbar-nav mb-0 d-flex align-items-center ms-4">
            {" "}
            <li className="nav-item pad">
              {" "}
              <a className="nav-link header-a" href="#RPI-ad" title="Features">
                Features
              </a>
              {" "}
            </li>
            {" "}
            <li className="nav-item pad">
              {" "}
              <a className="nav-link header-a" href="#why-choose-scouitIt" title="Why Scout">
                Why Scout
              </a>
              {" "}
            </li>
            {" "}
            <li className="nav-item pad">
              {" "}
              <a className="nav-link header-a hide-link" href="#case-study" title="Case Study">
                Case Study
              </a>
              {" "}
            </li>
            {" "}
            <li className="nav-item pad">
              {" "}
              <a className="nav-link header-a" href="#testimonial" title="Testomonials">
                Testimonial
              </a>
              {" "}
            </li>
            {" "}
            {" "}
            {" "}
          </ul>
          {" "}
          <div className="d-flex align-items-center ms-3">
            {" "}
            <button type="button" className="btn btn-outline-primary me-2 start-your-free" {...{ alt: "Start your 30-Days Free Trial" }} title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">
              30-Days Free Trial
            </button>
            {" "}
            <button type="button" className="btn book-a-demo" title="Schedule a Demo">
              {" "}
              <a href={"https://calendly.com/chawes-anisolutions/scout-discovery-call?utm_source=website&utm_medium=website&utm_campaign=scout_discovery"} target="_blank" rel="noopener" data-lx-onclick="openGCalPopup();return false;" style={{"textDecoration":"none","color":"white"}}>
                {" "}
                <img src="/Images/Vector.svg" alt="Schedule a Demo" className="img-fluid" />
                {"  Book Scout Demo "}
              </a>
              {" "}
            </button>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </nav>
  );
}
