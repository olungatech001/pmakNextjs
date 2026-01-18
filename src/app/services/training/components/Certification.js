import React from "react";

const Certification = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center mb-5">
        <div className="col-lg-12 text-center">
          <span className="badge bg-success mb-2">Professional Growth</span>
          <h2 className="display-5 fw-bold text-secondary mb-3">
            Government Performance Manager Certification
          </h2>
          <p className="lead text-dark fw-bold">
            An Investment in Your Career and Your Future
          </p>
          <div className="mx-auto bg-secondary mb-4" style={{ height: "3px", width: "80px" }}></div>
        </div>
      </div>

      <div className="row g-5">
        <div className="col-lg-6">
          <p className="text-muted">
            Achieving career advancement is growing more competitive each day.
            Education and professional certification are becoming necessary for
            promotion. To ensure professional success, you must continuously expand your skills.
          </p>
          <p className="text-muted">
            In The PMAK’s <strong>Certified Government Performance Manager (CGPM)</strong> program,
            you will acquire the skills to become the lead performance management resource 
            for your organization.
          </p>
        </div>
        <div className="col-lg-6">
           <div className="p-4 bg-white shadow rounded border-start border-success border-5">
              <h4 className="fw-bold text-secondary">How It Works</h4>
              <p className="mb-0 text-muted">
                The design is simple: take <strong>three core courses</strong>, 
                <strong> three electives</strong>, and complete a <strong>Capstone project</strong>. 
                Each person receives individual attention necessary for success.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Certification;