import React from "react";

export const metadata = {
  title: 'Privacy Policy | PMAK KENYA LIMITED',
  description: 'Privacy Policy for PMAK Kenya Limited detailing our data collection, processing, and protection principles.',
};

export default function PrivacyPolicy() {
  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-4 text-secondary">
        Privacy Policy for PMAK Kenya Limited
      </h1>
      <p className="text-center lead mb-5">Last updated: January 18, 2026</p>

      <div className="row justify-content-center">
        <div className="col-lg-10">
          <section className="mb-5">
            <h3 className="fw-bold text-secondary mb-3">Definitions:</h3>
            <p>
              <strong>GDPR:</strong> General Data Protection Regulation Act.
            </p>
            <p>
              <strong>Data Controller:</strong> Natural or legal person who
              determines the purposes and means of processing personal
              information.
            </p>
            <p>
              <strong>Data Processor:</strong> Natural or legal person
              processing the data on behalf of the Data Controller.
            </p>
            <p>
              <strong>Data Subject:</strong> Any living individual using our
              Service and is the subject of Personal Data.
            </p>
          </section>

          <section className="mb-5">
            <h3 className="fw-bold text-secondary mb-3">
              1. Principles for Processing Personal Data
            </h3>
            <p>Our principles for processing personal data include:</p>
            <ul className="list-unstyled ms-3">
              <li className="mb-2">
                <i className="fas fa-check text-success me-2"></i>
                <strong>Fairness and lawfulness:</strong> All personal data is
                collected and processed legally and fairly, protecting Data
                Subjects’ rights.
              </li>
              <li className="mb-2">
                <i className="fas fa-check text-success me-2"></i>
                <strong>Specific purpose:</strong> Data processing is restricted
                to defined purposes.
              </li>
              <li>
                <i className="fas fa-check text-success me-2"></i>
                <strong>Transparency:</strong> Data Subjects are informed about
                data collection, processing, and usage.
              </li>
            </ul>
          </section>

          <section className="mb-5">
            <h3 className="fw-bold text-secondary mb-3">
              2. What Personal Data We Collect and Process
            </h3>
            <p>
              We collect various types of personal data, including but not
              limited to:
            </p>
            <ul className="list-unstyled ms-3">
              <li className="mb-2"><i className="fas fa-dot-circle text-secondary me-2 small"></i>Email address</li>
              <li className="mb-2"><i className="fas fa-dot-circle text-secondary me-2 small"></i>First name and last name</li>
              <li className="mb-2"><i className="fas fa-dot-circle text-secondary me-2 small"></i>Phone number</li>
              <li><i className="fas fa-dot-circle text-secondary me-2 small"></i>Address, State, Province, ZIP/Postal code, City</li>
            </ul>
          </section>

          <section className="mb-5">
            <h3 className="fw-bold text-secondary mb-3">
              3. How We Use the Personal Data
            </h3>
            <p>PMAK Kenya uses the collected personal data for:</p>
            <ul className="list-unstyled ms-3">
              <li className="mb-2"><i className="fas fa-angle-right text-success me-2"></i>Providing services</li>
              <li className="mb-2"><i className="fas fa-angle-right text-success me-2"></i>Notifying about changes to our services and/or products</li>
              <li className="mb-2"><i className="fas fa-angle-right text-success me-2"></i>Providing customer support</li>
              <li className="mb-2"><i className="fas fa-angle-right text-success me-2"></i>Improving our services</li>
              <li><i className="fas fa-angle-right text-success me-2"></i>Detecting and addressing technical issues</li>
            </ul>
          </section>

          <section className="mb-5">
            <h3 className="fw-bold text-secondary mb-3">
              4. Legal Basis for Collecting and Processing Personal Data
            </h3>
            <p>
              PMAK Kenya collects and processes personal data under the
              following bases:
            </p>
            <ul className="list-unstyled ms-3">
              <li className="mb-2"><i className="fas fa-gavel text-secondary me-2"></i>Performance of a contract</li>
              <li className="mb-2"><i className="fas fa-gavel text-secondary me-2"></i>Consent provided by the Data Subject</li>
              <li className="mb-2"><i className="fas fa-gavel text-secondary me-2"></i>Legitimate interests pursued by PMAK</li>
              <li><i className="fas fa-gavel text-secondary me-2"></i>Legal compliance</li>
            </ul>
          </section>

          <section className="mb-5">
            <h3 className="fw-bold text-secondary mb-3">
              5. Retention of Personal Data
            </h3>
            <p>
              PMAK Kenya retains personal information only as long as necessary,
              complying with legal obligations, resolving disputes, and
              enforcing policies.
            </p>
          </section>

          <section className="mb-5">
            <h3 className="fw-bold text-secondary mb-3">
              6. Data Protection Rights
            </h3>
            <p>
              Residents of the EEA have data protection rights, including:
            </p>
            <ul className="list-unstyled ms-3">
              <li className="mb-2"><i className="fas fa-shield-alt text-success me-2"></i>The right to access, update, or delete information</li>
              <li className="mb-2"><i className="fas fa-shield-alt text-success me-2"></i>The right of rectification</li>
              <li className="mb-2"><i className="fas fa-shield-alt text-success me-2"></i>The right to object</li>
              <li className="mb-2"><i className="fas fa-shield-alt text-success me-2"></i>The right of restriction</li>
              <li className="mb-2"><i className="fas fa-shield-alt text-success me-2"></i>The right to data portability</li>
              <li><i className="fas fa-shield-alt text-success me-2"></i>The right to withdraw consent</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}