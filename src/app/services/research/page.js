import React from "react";

export const metadata = {
  title: 'Research & Insights | PMAK KENYA LIMITED',
  description: 'Driving impactful decisions through evidence-based research, surveys, and data-driven insights for government and private sectors.',
};

export default function ResearchPage() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold text-secondary mb-3">
          Research and Insights
        </h1>
        <p className="lead fw-semibold text-muted mx-auto" style={{ maxWidth: "800px" }}>
          Driving impactful decisions through evidence-based research and
          data-driven insights.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="mb-5">
            <p className="lead text-secondary opacity-75">
              At PMAK Kenya, our research initiatives focus on uncovering
              innovative solutions and providing actionable insights to inform
              policy and practice. Through extensive surveys and focus groups,
              the Centre has created and maintained a comprehensive measures
              database. This enables us to perform apples-to-apples comparisons
              of government program results, ensuring transparency,
              accountability, and efficiency in public administration.
            </p>
          </div>

          <div className="row g-4 mb-5">
            <div className="col-md-6">
              <div className="p-4 bg-light rounded h-100 border-start border-success border-5 shadow-sm">
                <h3 className="h4 text-secondary fw-bold mb-3">Our Approach</h3>
                <ul className="list-unstyled">
                  <li className="mb-3 d-flex align-items-start">
                    <i className="fas fa-check-circle text-success me-3 mt-1"></i>
                    <div>
                        <strong>Data Collection:</strong> We engage with communities,
                        policymakers, and stakeholders through surveys, interviews, and
                        focus groups.
                    </div>
                  </li>
                  <li className="mb-3 d-flex align-items-start">
                    <i className="fas fa-check-circle text-success me-3 mt-1"></i>
                    <div>
                        <strong>Analysis:</strong> Leveraging statistical methods and
                        cutting-edge analytical tools, we translate raw data into
                        meaningful insights.
                    </div>
                  </li>
                  <li className="d-flex align-items-start">
                    <i className="fas fa-check-circle text-success me-3 mt-1"></i>
                    <div>
                        <strong>Actionable Reporting:</strong> Our findings are
                        documented in detailed reports, guiding evidence-based
                        decision-making.
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-4 bg-light rounded h-100 border-start border-primary border-5 shadow-sm">
                <h3 className="h4 text-secondary fw-bold mb-3">Key Research Areas</h3>
                <ul className="list-unstyled">
                  <li className="mb-3 d-flex align-items-start">
                    <i className="fas fa-angle-right text-primary me-3 mt-1"></i>
                    <div>
                        <strong>Program Evaluation:</strong> Assessing the effectiveness
                        of government initiatives and social programs to identify areas
                        for improvement.
                    </div>
                  </li>
                  <li className="mb-3 d-flex align-items-start">
                    <i className="fas fa-angle-right text-primary me-3 mt-1"></i>
                    <div>
                        <strong>Inclusion and Equality:</strong> Investigating barriers
                        to inclusion and developing strategies to promote equity.
                    </div>
                  </li>
                  <li className="d-flex align-items-start">
                    <i className="fas fa-angle-right text-primary me-3 mt-1"></i>
                    <div>
                        <strong>Community Development:</strong> Researching sustainable
                        development solutions to empower local communities.
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-secondary text-white p-5 rounded text-center">
             <h3 className="fw-bold mb-3">Join Our Research Efforts</h3>
             <p className="mb-0">
               Collaboration is at the heart of what we do. If you are a
               researcher, policymaker, or organization interested in partnering
               with us or contributing to our measures database, we would love to
               hear from you. Together, we can build a more informed and
               inclusive future.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}