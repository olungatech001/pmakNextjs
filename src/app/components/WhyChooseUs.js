import React from "react";

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "Expertise in Performance Management",
      description:
        "With over a decade of experience, we design and implement performance contracting and management systems, setting the standard for effective service delivery.",
      icon: "fa-chart-line",
    },
    {
      title: "Comprehensive Training Programs",
      description:
        "Our training programs equip government and private sector managers with the skills needed to enhance organizational capacity and meet performance goals.",
      icon: "fa-chalkboard-teacher", // or fa-user-graduate
    },
    {
      title: "Proven Consulting Services",
      description:
        "We provide tailored consulting solutions, helping organizations achieve measurable outcomes and drive impactful reforms across various sectors.",
      icon: "fa-briefcase", // or fa-handshake
    },
  ];

  return (
    <div className="container-fluid bg-light text-dark py-5">
      <div className="container">
        <div
          className="row align-items-center"
          style={{ minHeight: "60vh" }}
        >
          {/* Left Column: Title and Intro */}
          <div className="col-lg-5 mb-5 mb-lg-0 text-center text-lg-start">
            <h2 className="display-5 fw-bold text-secondary mb-4">
              Why Choose <span className="text-dark">PMAK Kenya?</span>
            </h2>
            <p className="lead text-muted mb-4">
              At PMAK Kenya, we are dedicated to driving innovation, enhancing
              performance, and modernizing public and private administration.
              Here's why we are your trusted partner for transformative change.
            </p>
            {/* Optional Call to Action */}
            <a href="/contact" className="btn btn-success rounded-pill px-4 py-2 fw-bold">
              Get in Touch
            </a>
          </div>

          {/* Divider Column (Visible only on Desktop) */}
          <div className="col-lg-1 d-none d-lg-flex justify-content-center">
             <div style={{ width: "1px", height: "300px", backgroundColor: "#dee2e6" }}></div>
          </div>

          {/* Right Column: Features List */}
          <div className="col-lg-6">
            <div className="d-flex flex-column gap-4">
              {reasons.map((reason, index) => (
                <div 
                  key={index} 
                  className="d-flex flex-column flex-md-row align-items-center align-items-md-start text-center text-md-start p-3 rounded bg-white shadow-sm h-100"
                >
                  <div className="flex-shrink-0 mb-3 mb-md-0 me-md-4">
                    <div 
                      className="d-flex align-items-center justify-content-center rounded-circle bg-success bg-opacity-10 text-success"
                      style={{ width: "60px", height: "60px" }}
                    >
                      <i className={`fas ${reason.icon} fa-lg`}></i>
                    </div>
                  </div>
                  <div>
                    <h4 className="fw-bold text-secondary h5 mb-2">
                      {reason.title}
                    </h4>
                    <p className="mb-0 text-muted">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}