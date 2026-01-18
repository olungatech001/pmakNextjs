import React from "react";

const CertificationContent = () => {
  return (
    <section className="container py-5">
      <div className="row justify-content-center text-center mb-5">
        <div className="col-lg-9">
          <h2 className="display-6 fw-bold text-secondary mb-3">
            Certification Program Overview
          </h2>
          <div className="mx-auto bg-success mb-4" style={{ height: "3px", width: "80px" }}></div>
          <p className="lead text-muted">
            Government managers and Performance Contracting Co-ordinators are now
            required to receive formal certification. Our programs are customized to 
            meet the demands of numerous government functions while maintaining 
            fundamental performance management skills.
          </p>
        </div>
      </div>

      <div className="row align-items-center bg-light rounded p-4 p-lg-5 shadow-sm">
        <div className="col-lg-8">
          <h3 className="h4 text-success fw-bold mb-3">
            Certified Government Performance Manager (CGPM)
          </h3>
          <p className="text-secondary mb-4">
            In The PMAK’s CGPM program, you will acquire the skills and tools to make 
            you the lead performance management resource for your organization. 
            Upon completion, you will gain both a professional distinction and academic credit.
          </p>
          <div className="d-flex align-items-start">
             <i className="fas fa-project-diagram text-success mt-1 me-3 fa-lg"></i>
             <div>
                 <h5 className="fw-bold">Includes Capstone Project</h5>
                 <p className="small text-muted mb-0">
                    A real project from your agency that you can use to apply concepts 
                    and receive expert feedback, all while meeting your internal deadlines.
                 </p>
             </div>
          </div>
        </div>
        
        {/* Visual Decoration */}
        <div className="col-lg-4 text-center mt-4 mt-lg-0">
            <div className="d-inline-block p-4 rounded-circle bg-white shadow-sm border border-success border-2">
                <i className="fas fa-certificate fa-5x text-warning"></i>
            </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationContent;