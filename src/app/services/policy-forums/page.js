import React from "react";

export const metadata = {
  title: 'Policy Forums | PMAK KENYA LIMITED',
  description: 'Quarterly policy forums fostering dialogue, knowledge sharing, and best practices for government management reform and decision-making.',
};

export default function PolicyForumsPage() {
  const objectives = [
    {
      title: "Sharing Knowledge",
      description: "Provide a venue for experts to share insights on new reforms, best practices, and regulatory changes in government management.",
      icon: "fa-share-alt"
    },
    {
      title: "Policy Influence",
      description: "Influence the development and implementation of policies that support effective governance and transparent management.",
      icon: "fa-gavel"
    },
    {
      title: "Capacity Building",
      description: "Strengthen the capacity of government managers to understand, adopt, and manage performance-based management systems.",
      icon: "fa-university"
    },
    {
      title: "Networking",
      description: "Facilitate networking among policy experts, government managers, and decision-makers to build partnerships and share experiences.",
      icon: "fa-users"
    }
  ];

  return (
    <main>
      {/* Hero Header */}
      <div className="bg-success text-white py-5 text-center">
        <div className="container">
          <h1 className="display-4 fw-bold">Policy Forums</h1>
          <p className="lead opacity-90 mx-auto" style={{ maxWidth: "700px" }}>
            Connecting decision-makers, experts, and professionals to drive
            government management reform.
          </p>
        </div>
      </div>

      <div className="container py-5">
        {/* Introduction Section */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-10 text-center">
            <h2 className="text-secondary fw-bold mb-4">Thought Leadership in Action</h2>
            <div className="mx-auto bg-success mb-4" style={{ height: "3px", width: "80px" }}></div>
            <p className="lead text-muted mb-4">
              As a thought leader in government management reform, PMAK hosts quarterly policy
              forums to offer decision-makers and government managers insights on
              the latest reforms, mandates, and best management practices.
            </p>
            <p className="text-muted">
              These forums provide a platform for collaboration between key
              stakeholders, including government officials, policy experts, and
              performance management professionals. Through these interactions,
              PMAK fosters dialogue aimed at driving the effective
              implementation of performance management frameworks and ensuring
              that government operations align with both national and
              international best practices.
            </p>
          </div>
        </div>

        {/* Objectives Section */}
        <div className="row g-4">
            <div className="col-12 text-center mb-3">
                <h3 className="h2 text-secondary fw-bold">Forum Objectives</h3>
            </div>
            
            {objectives.map((obj, index) => (
                <div key={index} className="col-md-6">
                    <div className="card h-100 border-0 shadow-sm hover-lift">
                        <div className="card-body p-4 d-flex align-items-start">
                            <div className="flex-shrink-0 me-3">
                                <div className="bg-success bg-opacity-10 text-success rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                                    <i className={`fas ${obj.icon} fa-lg`}></i>
                                </div>
                            </div>
                            <div>
                                <h4 className="card-title fw-bold text-dark h5">{obj.title}</h4>
                                <p className="card-text text-muted small">
                                    {obj.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        {/* Call to Action Box */}
        <div className="mt-5 p-5 bg-light rounded text-center border border-success border-opacity-25">
             <h3 className="fw-bold text-secondary">Join the Conversation</h3>
             <p className="text-muted mb-4">
                 Interested in attending our next Policy Forum or speaking as an expert?
             </p>
             <a href="/contact" className="btn btn-success rounded-pill px-5 fw-bold">
                 Contact Us to Learn More
             </a>
        </div>
      </div>
    </main>
  );
}