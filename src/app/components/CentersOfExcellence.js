'use client';

const CentersOfExcellence = () => {
  const centers = [
    "Performance Management",
    "Financial Management",
    "Human Capital Management",
    "Project Management",
    "Environmental Management and Sustainability",
    "Information Technology",
    "Acquisition and Sourcing",
    "Process Improvement",
    "Administrative Management",
  ];

  return (
    // 'bg-success' uses standard Bootstrap green. 
    // You can revert to style={{ backgroundColor: "green" }} if you prefer a specific shade.
    <div className="bg-success text-white py-5 section-centers">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold mb-3">
            Our Centers of Excellence
          </h2>
          <div className="mx-auto bg-white mb-4" style={{ height: "3px", width: "80px", opacity: 0.7 }}></div>
          <p className="lead mx-auto" style={{ maxWidth: "700px" }}>
            PMAK Kenya operates several function-based Centers of Excellence, 
            delivering specialized expertise in:
          </p>
        </div>

        <div className="row g-4">
          {centers.map((center, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div 
                className="d-flex align-items-center p-3 rounded h-100"
                style={{ 
                  backgroundColor: "rgba(255, 255, 255, 0.1)", // Semi-transparent white
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "transform 0.3s ease, background 0.3s ease",
                  cursor: "default"
                }}
                // Inline hover effect simulation (or use CSS classes)
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.2)";
                    e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                    e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div className="flex-shrink-0 me-3">
                  <i className="fa fa-check-circle fa-2x text-warning"></i>
                </div>
                <div>
                  <h5 className="mb-0 fw-normal" style={{ fontSize: "1.1rem" }}>{center}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 text-center mx-auto opacity-75" style={{ maxWidth: "800px" }}>
          Each center is dedicated to enhancing specific areas of public and
          private administration, ensuring that our clients receive the most
          relevant and effective support.
        </p>
      </div>
    </div>
  );
};

export default CentersOfExcellence;