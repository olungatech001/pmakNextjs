import React from "react";

const PerformanceSection = () => {
  return (
    <section>
      {/* Performance Contracting */}
      <div className="row mb-5 align-items-center">
        <div className="col-lg-12">
           <div className="d-flex align-items-center mb-3">
                <i className="fas fa-file-contract fa-2x text-success me-3"></i>
                <h3 className="text-secondary fw-bold mb-0">Performance Contracting & Appraisal</h3>
           </div>
           <p className="text-muted">
             For the past semi-decade, PMAK has been the leading private sector champion transforming 
             Performance Contracting and Appraisal in Kenya. We championed the development of the 
             first prototype of an electronic performance contracting system (ePC) in 2009/2010.
           </p>
           <div className="alert alert-light border shadow-sm">
             <strong>Our System Capabilities:</strong> Facilitates online submission of Performance Reports 
             for Ministries, Agencies, and County Governments, enabling efficiency, transparency, 
             and time-bound awarding of best performers.
           </div>
        </div>
      </div>

      {/* Measurement & Evaluation Grid */}
      <div className="row g-5">
        <div className="col-lg-6">
            <div className="h-100">
                <div className="d-flex align-items-center mb-3">
                    <i className="fas fa-ruler-vertical fa-2x text-primary me-3"></i>
                    <h3 className="h4 text-secondary fw-bold mb-0">Performance Measurement</h3>
                </div>
                <p className="fst-italic text-muted">"What Gets Measured Gets Done"</p>
                <p>We help managers conquer challenges including:</p>
                <ul className="list-unstyled text-muted">
                    <li className="mb-2"><i className="fas fa-angle-right text-primary me-2"></i> <strong>Where to Start:</strong> Measuring outcomes not outputs.</li>
                    <li className="mb-2"><i className="fas fa-angle-right text-primary me-2"></i> <strong>Audit:</strong> Determining which measurement systems actually work.</li>
                    <li><i className="fas fa-angle-right text-primary me-2"></i> <strong>Selection:</strong> Choosing measures that drive organizational change.</li>
                </ul>
            </div>
        </div>
        
        <div className="col-lg-6">
            <div className="h-100">
                <div className="d-flex align-items-center mb-3">
                    <i className="fas fa-clipboard-check fa-2x text-primary me-3"></i>
                    <h3 className="h4 text-secondary fw-bold mb-0">Evaluation & Reporting</h3>
                </div>
                <p className="text-muted">
                    Measures only tell part of the story. We conduct thorough program evaluations to providing realistic recommendations.
                </p>
                <ul className="list-unstyled text-muted">
                    <li className="mb-2"><i className="fas fa-check text-success me-2"></i> Comprehensive evaluation techniques.</li>
                    <li className="mb-2"><i className="fas fa-check text-success me-2"></i> Effective reporting to convey results.</li>
                    <li><i className="fas fa-check text-success me-2"></i> Stakeholder engagement to build credibility.</li>
                </ul>
            </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceSection;