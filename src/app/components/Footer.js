import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-5 bg-white text-dark border-top">
      <div className="container">
        <div className="row">
          {/* About Section */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold text-secondary mb-3">About Us</h5>
            <p className="text-muted small">
              PMAK Kenya is committed to promoting modern practices and
              advancing knowledge in Kenya's manufacturing and public sectors. We aim to
              empower organizations with tools for efficiency and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold text-secondary mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link href="/" className="text-dark text-decoration-none hover-link">
                  <i className="fa fa-chevron-right me-2 text-success small"></i>
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/about" className="text-dark text-decoration-none hover-link">
                  <i className="fa fa-chevron-right me-2 text-success small"></i>
                  About
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/services" className="text-dark text-decoration-none hover-link">
                  <i className="fa fa-chevron-right me-2 text-success small"></i>
                  Services
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/terms-and-conditions" className="text-dark text-decoration-none hover-link">
                  <i className="fa fa-chevron-right me-2 text-success small"></i>
                  Terms and Conditions
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/privacy-policy" className="text-dark text-decoration-none hover-link">
                  <i className="fa fa-chevron-right me-2 text-success small"></i>
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Offerings */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold text-secondary mb-3">Offerings</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link href="/services/research" className="text-dark text-decoration-none hover-link">
                  <i className="fa fa-chevron-right me-2 text-success small"></i>
                  Research
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/services/training" className="text-dark text-decoration-none hover-link">
                  <i className="fa fa-chevron-right me-2 text-success small"></i>
                  Training
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/services/certification" className="text-dark text-decoration-none hover-link">
                  <i className="fa fa-chevron-right me-2 text-success small"></i>
                  Certification
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/services/policy-forums" className="text-dark text-decoration-none hover-link">
                  <i className="fa fa-chevron-right me-2 text-success small"></i>
                  Policy Forums
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/services/consulting" className="text-dark text-decoration-none hover-link">
                  <i className="fa fa-chevron-right me-2 text-success small"></i>
                  Consultancy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-3">
            <h5 className="fw-bold text-secondary mb-3">Contact Info</h5>
            <p className="mb-2 small">
              <i className="fa fa-map-marker-alt me-2 text-success"></i>
              P.O Box 2221-00200 Nairobi, Kenya
            </p>
            <p className="mb-2 small">
              <i className="fa fa-phone me-2 text-success"></i> 
              0726346929 / 0722451844
            </p>
            <p className="mb-3 small">
              <i className="fa fa-envelope me-2 text-success"></i>
              info@pmakkenya.co.ke
            </p>
          </div>
        </div>

        {/* Horizontal Separator */}
        <hr className="my-4" />

        {/* Footer Bottom */}
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-center text-center mt-4">
          <small className="mb-2 mb-lg-0 text-muted">
            &copy; {currentYear} PMAK Kenya Limited, All Rights Reserved.
          </small>
          <small className="text-muted">
            Designed & Developed by
            <a
              href="https://olunga.tech"
              className="ms-2 text-success fw-bold text-decoration-none"
              target="_blank"
              rel="noopener noreferrer"
            >
              Olunga Tech Creations
            </a>
          </small>
        </div>
      </div>
    </footer>
  );
}