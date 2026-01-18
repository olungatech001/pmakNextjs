import React from "react";

const StrategyAndResources = () => {
  return (
    <section>
      <div className="row g-5">
        {/* Strategic Planning */}
        <div className="col-lg-5">
             <div className="p-4 bg-light rounded shadow-sm h-100">
                <div className="mb-3 text-success"><i className="fas fa-chess fa-3x"></i></div>
                <h3 className="text-secondary fw-bold">Strategic Planning</h3>
                <p className="text-muted">
                    Mission, Vision, Strategies, and Tactics: Without the best guided facilitation, 
                    it is hard to get the right stakeholders together to set a clear plan.
                </p>
                <p className="text-muted">
                    The Centre has a talent for engaging public organizations in crafting, designing, 
                    and measuring hard-to-measure outcomes. We measure the intangibles that are 
                    indicators of long-term success.
                </p>
             </div>
        </div>

        {/* Resource Alignment */}
        <div className="col-lg-7">
             <div className="h-100 ps-lg-4">
                <h3 className="text-secondary fw-bold mb-3">
                    <i className="fas fa-balance-scale text-success me-2"></i>
                    Resource Alignment
                </h3>
                <p className="text-muted">
                    We take our understanding of the government budget process and reflect it in 
                    budget formulation, justification, and execution.
                </p>
                
                <h5 className="fw-bold mt-4">Internal Reporting Systems:</h5>
                <ul className="list-inline">
                    <li className="list-inline-item badge bg-secondary me-2 p-2 mb-2">Dashboards</li>
                    <li className="list-inline-item badge bg-secondary me-2 p-2 mb-2">Initiative Tracking</li>
                    <li className="list-inline-item badge bg-secondary p-2 mb-2">Activity-Based Costing</li>
                </ul>

                <h5 className="fw-bold mt-3">Performance Reporting Steps:</h5>
                <ul className="list-unstyled text-muted">
                    <li className="mb-2 d-flex align-items-start">
                        <i className="fas fa-dot-circle text-primary me-2 mt-1"></i>
                        <span>Establish KPIs to determine effectiveness.</span>
                    </li>
                    <li className="d-flex align-items-start">
                        <i className="fas fa-dot-circle text-primary me-2 mt-1"></i>
                        <span>Understand stakeholder interests and provide credible independent evaluations.</span>
                    </li>
                </ul>
             </div>
        </div>
      </div>
    </section>
  );
};

export default StrategyAndResources;