import React from "react";

const MissionVision = () => {
  const centersOfExcellence = [
    "Performance Management",
    "Financial Management",
    "Human Capital Management",
    "Project Management",
    "Environmental Management and Sustainability",
    "Information Technology",
    "Acquisition and Sourcing",
    "Process Improvement & Administrative Management",
  ];

  return (
    <div className="bg-success text-white py-5">
      <div className="container">
        <div className="row g-5">
          {/* First Column: Mission and Corporate Vision */}
          <div className="col-lg-6">
            <div className="mb-5">
              <div className="d-flex align-items-center mb-3">
                <div className="bg-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '50px', height: '50px'}}>
                    <i className="fas fa-bullseye text-success fa-lg"></i>
                </div>
                <h2 className="fw-bold mb-0">Mission</h2>
              </div>
              <p className="lead opacity-90">
                Providing training, consultancy, project support, organizational
                and technological services aimed at the innovation of its
                Clientele and other Public Administration structures.
              </p>
            </div>

            <div>
              <div className="d-flex align-items-center mb-3">
                <div className="bg-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: '50px', height: '50px'}}>
                    <i className="fas fa-eye text-success fa-lg"></i>
                </div>
                <h2 className="fw-bold mb-0">Corporate Vision</h2>
              </div>
              <p className="lead opacity-90">
                Stated in the claim <em>"Supporting a changing Private & Public
                Administration"</em>, the vision describes the essence of the
                tasks entrusted to the Company: PMAK is a strong champion of
                enhancement of technology for humanity and a partner for public
                administration supporting it in its drive towards modernization.
              </p>
            </div>
          </div>

          {/* Second Column: Centers of Excellence */}
          <div className="col-lg-6">
            <div className="p-4 rounded" style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}>
              <h3 className="mb-4 fw-bold border-bottom border-light pb-2 d-inline-block">
                Our Centers of Excellence
              </h3>
              <p className="mb-4">
                Most of PMAK’s educational services are developed around
                function-based Centers of Excellence, including:
              </p>
              
              <ul className="list-unstyled">
                {centersOfExcellence.map((item, index) => (
                  <li key={index} className="mb-2 d-flex align-items-center">
                    <i className="fas fa-check-circle text-warning me-3"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 small opacity-75 fst-italic">
                The Centre also maintains several Centers of Excellence devoted
                to mission-based topics, including Law Enforcement and
                Education.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;