import React from "react";

const AreasOfExpertise = () => {
  const areas = [
    {
      title: "Integrated Education Management (NET-Professional)",
      content: "Advancing development evaluation by refining methods and integrating ICT in education for improved access, learning, and administration. We envision ICT as a universal tool to bridge the gap between students, parents, and management.",
      icon: "fa-laptop-code"
    },
    {
      title: "Environmental Management and Sustainability",
      content: "Helping MDAs and Counties meet environmental sustainability targets. We guide institutions on environmental audits, policy adoption, waste management, and CSR projects.",
      icon: "fa-leaf"
    },
    {
      title: "Strategic Planning",
      content: "Moving beyond crafted mission statements to results-oriented actionable plans. We help organizations focus on activities that matter most to their mission and align resources for success.",
      icon: "fa-chess-knight"
    },
    {
      title: "Performance Measurement",
      content: "Developing meaningful performance measures through a top-down, bottom-up review. We provide resources to systematically create measures that are relevant and valid.",
      icon: "fa-chart-bar"
    },
    {
      title: "Workforce Management",
      content: "Addressing workforce gaps and transitioning human capital plans into action. We help build human capital plans, measure HR performance, and identify mission-critical positions.",
      icon: "fa-users-cog"
    },
    {
      title: "Project Management",
      content: "Aligned with PMI framework, our training focuses on practical application to ensure project costs and schedules align with strategy, overcoming risks of poor planning.",
      icon: "fa-project-diagram"
    },
    {
      title: "Administrative Management",
      content: "Empowering administrative professionals with skills to become valued team members. We map out professional development plans from needs assessment to skills development.",
      icon: "fa-briefcase"
    }
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold text-secondary">Areas of Expertise</h2>
          <div className="mx-auto bg-success mb-4" style={{ height: "3px", width: "80px" }}></div>
        </div>
        
        <div className="row g-4">
          {areas.map((area, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <i className={`fas ${area.icon} fa-2x text-success`}></i>
                  </div>
                  <h5 className="card-title fw-bold text-dark mb-3">{area.title}</h5>
                  <p className="card-text text-muted small">{area.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreasOfExpertise;