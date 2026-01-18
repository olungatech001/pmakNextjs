import React from "react";

const ConsultingIntro = () => {
  return (
    <div className="row justify-content-center text-center">
      <div className="col-lg-10">
        <p className="lead text-muted mb-4">
          PMAK consulting services are geared specifically to state and county
          governments, providing access to comprehensive methodologies for 
          government to achieve positive transformations within programs and workforce.
        </p>
        <div className="p-4 bg-light rounded border-start border-success border-5 shadow-sm text-start">
            <h5 className="text-secondary fw-bold mb-3">Focus Areas Include:</h5>
            <div className="row">
                <div className="col-md-6">
                    <ul className="list-unstyled mb-0">
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i> Strategic Planning</li>
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i> Performance Measurement</li>
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i> Resource Alignment</li>
                    </ul>
                </div>
                <div className="col-md-6">
                    <ul className="list-unstyled mb-0">
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i> Human Capital Management</li>
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i> Project Management</li>
                        <li className="mb-2"><i className="fas fa-check text-success me-2"></i> Process Improvement</li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultingIntro;