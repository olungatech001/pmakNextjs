import React from "react";

const ManagementAndImprovement = () => {
  return (
    <section>
      {/* Human Capital */}
      <div className="mb-5">
         <h3 className="text-secondary fw-bold mb-3">
            <i className="fas fa-users-cog text-success me-2"></i>
            Human Capital Management
         </h3>
         <p className="text-muted">
            Workforce Management is about identifying the workforce of today and creating a plan 
            that aligns to your strategic goals. We help you answer:
         </p>
         <div className="row g-4">
            <div className="col-md-6">
                <div className="bg-light p-3 rounded border-start border-3 border-secondary">
                    <p className="mb-0 small fw-bold">"What skill sets do you need vs. what do you have?"</p>
                </div>
            </div>
            <div className="col-md-6">
                <div className="bg-light p-3 rounded border-start border-3 border-secondary">
                    <p className="mb-0 small fw-bold">"What are your specific strategies to close that gap?"</p>
                </div>
            </div>
         </div>
      </div>

      <div className="row g-5">
         {/* Process Improvement */}
         <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                    <div className="mb-3 text-warning"><i className="fas fa-sync-alt fa-2x"></i></div>
                    <h4 className="card-title fw-bold">Process Improvement</h4>
                    <p className="card-text text-muted">
                        Our expertise in transforming processes has contributed to dramatic reductions 
                        in cycle time and cost savings worldwide. Lean and Six Sigma are integrated 
                        to provide a comprehensive toolset.
                    </p>
                    <h6 className="fw-bold mt-3">Key Considerations:</h6>
                    <ul className="small text-muted mb-0">
                        <li>Getting senior leadership on board.</li>
                        <li>Selecting White, Yellow, Green, or Black Belt training.</li>
                        <li>Mobilizing leaders to sustain deployment.</li>
                    </ul>
                </div>
            </div>
         </div>

         {/* Project Management */}
         <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm">
                <div className="card-body p-4">
                    <div className="mb-3 text-danger"><i className="fas fa-tasks fa-2x"></i></div>
                    <h4 className="card-title fw-bold">Project Management</h4>
                    <p className="card-text text-muted">
                        We provide high-impact solutions to government agencies seeking to improve 
                        project management policies in response to the high-risk of today's projects.
                    </p>
                    <div className="row mt-3">
                        <div className="col-6">
                            <h6 className="fw-bold text-secondary small">Assessment Services</h6>
                            <ul className="small text-muted list-unstyled">
                                <li><i className="fas fa-check text-success me-1"></i> Define processes</li>
                                <li><i className="fas fa-check text-success me-1"></i> Financial evaluation</li>
                            </ul>
                        </div>
                        <div className="col-6">
                            <h6 className="fw-bold text-secondary small">Support Services</h6>
                            <ul className="small text-muted list-unstyled">
                                <li><i className="fas fa-check text-success me-1"></i> Risk management</li>
                                <li><i className="fas fa-check text-success me-1"></i> Earned value plans</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
         </div>
      </div>
    </section>
  );
};

export default ManagementAndImprovement;