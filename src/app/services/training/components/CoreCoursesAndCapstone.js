import React from "react";

const CoreCoursesAndCapstone = () => {
  return (
    <div className="container py-5">
      {/* Core Courses */}
      <section className="mb-5">
        <h2 className="text-center mb-5 text-secondary fw-bold">The Core Courses</h2>
        
        <div className="row g-4">
            <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body p-4">
                        <div className="mb-3 text-success"><i className="fas fa-chess fa-2x"></i></div>
                        <h4 className="card-title fw-bold">Strategic Planning</h4>
                        <p className="card-text text-muted small">
                            Learn to think strategically from the beginning using PMAK's preferred methodology, the Logic Model.
                        </p>
                    </div>
                </div>
            </div>
            <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body p-4">
                        <div className="mb-3 text-success"><i className="fas fa-ruler-combined fa-2x"></i></div>
                        <h4 className="card-title fw-bold">Performance Measures</h4>
                        <p className="card-text text-muted small">
                            Develop and apply KPIs that link to your strategy and provide useful, actionable data.
                        </p>
                    </div>
                </div>
            </div>
            <div className="col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body p-4">
                        <div className="mb-3 text-success"><i className="fas fa-money-check-alt fa-2x"></i></div>
                        <h4 className="card-title fw-bold">Performance-Based Budgeting</h4>
                        <p className="card-text text-muted small">
                            Align your budget to goals using PMAK's Ten-Step Methodology for performance-based budgeting.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Capstone Project */}
      <section className="bg-light p-5 rounded">
        <div className="row align-items-center">
            <div className="col-lg-8">
                <h3 className="fw-bold text-secondary mb-3">The Capstone Project</h3>
                <p className="text-muted">
                    Most certification candidates use a real project from their agency,
                    using the time and expert advice to meet real deadlines.
                </p>
                <h5 className="fw-bold mt-4">Sample Projects:</h5>
                <ul className="text-muted">
                    <li>Revising the Strategic Planning Project</li>
                    <li>Development of New Performance Measures</li>
                    <li>Security and Facilities Program Evaluation</li>
                </ul>
            </div>
             <div className="col-lg-4 text-center">
                 <i className="fas fa-graduation-cap fa-5x text-success opacity-50"></i>
             </div>
        </div>
      </section>
    </div>
  );
};

export default CoreCoursesAndCapstone;