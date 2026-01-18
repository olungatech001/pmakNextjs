import React from "react";

export const metadata = {
  title: 'Terms and Conditions | PMAK KENYA LIMITED',
  description: 'Terms and Conditions for using PMAK Kenya Limited services and website.',
};

export default function TermsAndConditions() {
  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-4 text-secondary">
        Terms and Conditions for PMAK Kenya Limited
      </h1>
      <p className="text-center lead mb-5">Last updated: January 18, 2026</p>
      
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="p-4 bg-light rounded shadow-sm">
            <p className="lead">
              Please read these Terms and Conditions (“Terms”, “Terms and
              Conditions”) carefully before using the PMAK Kenya website.
            </p>
            <p>
              Your access to and use of the Service is conditioned on your
              acceptance of and compliance with these Terms. These Terms apply
              to all visitors, users, and others who access or use the
              Service. By accessing or using the Service, you agree to be
              bound by these Terms. If you disagree with any part of the
              terms, then you may not access the Service.
            </p>
          </div>

          <section className="mt-5">
            <h3 className="fw-bold text-secondary mb-3">
              <i className="fas fa-link me-2 text-success"></i>
              Links To Other Websites
            </h3>
            <p>
              Our Service may contain links to third-party websites or
              services that are not owned or controlled by PMAK Kenya. PMAK
              Kenya has no control over and assumes no responsibility for the
              content, privacy policies, or practices of any third-party
              websites or services.
            </p>
            <p>
              You further acknowledge and agree that PMAK Kenya shall not be
              responsible or liable, directly or indirectly, for any damage or
              loss caused or alleged to be caused by or in connection with the
              use of or reliance on any such content, goods, or services
              available on or through any such websites or services.
            </p>
          </section>

          <section className="mt-5">
            <h3 className="fw-bold text-secondary mb-3">
              <i className="fas fa-ban me-2 text-success"></i>
              Termination
            </h3>
            <p>
              We may terminate or suspend access to our Service immediately,
              without prior notice or liability, for any reason whatsoever,
              including without limitation if you breach the Terms.
            </p>
            <p>
              All provisions of the Terms which by their nature should survive
              termination shall survive termination, including, without
              limitation, ownership provisions, warranty disclaimers,
              indemnity, and limitations of liability.
            </p>
          </section>

          <section className="mt-5">
            <h3 className="fw-bold text-secondary mb-3">
              <i className="fas fa-sync-alt me-2 text-success"></i>
              Changes
            </h3>
            <p>
              We reserve the right, at our sole discretion, to modify or
              replace these Terms at any time. If a revision is material, we
              will try to provide at least 30 days’ notice prior to any new
              terms taking effect. What constitutes a material change will be
              determined at our sole discretion.
            </p>
          </section>

          <section className="mt-5 mb-5">
            <h3 className="fw-bold text-secondary mb-3">
              <i className="fas fa-envelope me-2 text-success"></i>
              Contact Us
            </h3>
            <p>
              If you have any questions about these Terms, please contact us at <strong>info@pmakkenya.co.ke</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}