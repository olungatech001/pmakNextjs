import React from "react";

const Achievements = () => {
  const achievementsList = [
    {
      id: 1,
      text: "Called “the leading think tank in performance measurement for government” as of the Performance Contracting Congress Statement from the congress roundtable analysis during the Naivasha Tenda-2012 Congress.",
      icon: "fa-star",
    },
    {
      id: 2,
      text: "PMAK has been a leader in Performance Management (Performance Contracting and Measurement for the Republic of Kenya) training and policy since the PC administration transition.",
      icon: "fa-chart-line",
    },
    {
      id: 3,
      text: "As part of the Government Performance and Sector Reforms, PMAK collaborates with government organizations to share best practices, work with limited budgets, and improve efficiency to enhance citizen service delivery.",
      icon: "fa-hands-helping",
    },
    {
      id: 4,
      text: "Published several research reports regarding performance management initiatives, providing actionable insights for better governance and performance improvements.",
      icon: "fa-book-open",
    },
    {
      id: 5,
      text: "Trains thousands of government and private managers annually on performance-based topics using a best-practices foundation to deliver effective methodologies for improving performance.",
      icon: "fa-chalkboard-teacher",
    },
  ];

  return (
    <div className="bg-dark text-white py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold text-white mb-3">Our Achievements</h2>
          <div className="mx-auto bg-success mb-4" style={{ height: "3px", width: "60px" }}></div>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="d-flex flex-column gap-4">
              {achievementsList.map((item) => (
                <div 
                  key={item.id} 
                  className="d-flex align-items-start p-3 rounded hover-effect"
                  style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                >
                  <div className="flex-shrink-0 me-4 mt-1">
                    <div className="d-flex align-items-center justify-content-center rounded-circle bg-success bg-opacity-25" style={{ width: "50px", height: "50px" }}>
                        <i className={`fas ${item.icon} text-success fa-lg`}></i>
                    </div>
                  </div>
                  <div>
                    <p className="mb-0 lead fs-6 opacity-90">
                      {item.text}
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
};

export default Achievements;