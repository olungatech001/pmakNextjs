import React from "react";

const Offerings = () => {
  const offeringsData = [
    {
      title: "Research",
      description:
        "Through extensive surveys and focus groups, the Centre has created and maintained a measures database for apples-to-apples comparisons of government program results.",
      icon: "fa-search-plus",
    },
    {
      title: "Training",
      description:
        "PMAK offers over 50 open enrollment courses annually and can bring any course on-site. Intensive, methodology-based courses include step-by-step processes to improve organizational management capacity.",
      icon: "fa-chalkboard-teacher",
    },
    {
      title: "Certification",
      description:
        "Government managers and Performance Contracting Co-ordinators are now required to receive formal certification. Programs are customized to meet demands while maintaining fundamental performance skills.",
      icon: "fa-certificate",
    },
    {
      title: "Policy Forums",
      description:
        "As a thought leader in government management reform, PMAK hosts quarterly policy forums to provide decision makers ideas on the latest reforms, mandates, and best management practices.",
      icon: "fa-comments",
    },
    {
      title: "Consulting",
      description:
        "The Centre's consulting services provide access to comprehensive and experience-tested methodologies for government and private firms to achieve radical transformations.",
      icon: "fa-handshake",
    },
  ];

  return (
    <div className="container px-4 py-5">
      <div className="text-center mb-5">
        <h2 className="display-6 fw-bold text-secondary mb-3">What We Offer</h2>
        <div className="mx-auto bg-success mb-4" style={{ height: "3px", width: "60px" }}></div>
        <p className="lead text-muted mx-auto" style={{ maxWidth: "800px" }}>
          PMAK Kenya offers a comprehensive suite of services designed to enhance
          performance, transparency, and accountability.
        </p>
      </div>

      <div className="row g-4 justify-content-center">
        {offeringsData.map((offering, index) => (
          <div key={index} className="col-lg-4 col-md-6">
            <div className="card h-100 border-0 shadow-sm hover-lift">
              <div className="card-body p-4 text-center text-md-start">
                <div className="mb-3 d-inline-block p-3 rounded-circle bg-success bg-opacity-10 text-success">
                  <i className={`fas ${offering.icon} fa-2x`}></i>
                </div>
                <h4 className="card-title fw-bold text-secondary mb-3">
                  {offering.title}
                </h4>
                <p className="card-text text-muted">
                  {offering.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offerings;