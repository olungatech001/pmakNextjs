import React from "react";

const TeamSection = () => {
  const stats = [
    {
      label: "Dedicated Professionals",
      value: "15",
      icon: "fa-users",
      color: "text-primary",
    },
    {
      label: "Women in Leadership",
      value: "40%",
      icon: "fa-female",
      color: "text-danger",
    },
    {
      label: "Support IT Evolution",
      value: "50%+",
      icon: "fa-laptop-code",
      color: "text-success",
    },
    {
      label: "Spending Rationalization",
      value: "33%",
      icon: "fa-chart-pie",
      color: "text-warning",
    },
  ];

  return (
    <div className="bg-light py-5">
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <h2 className="display-6 fw-bold text-secondary mb-4">Our Team</h2>
            <div className="mx-auto bg-success mb-4" style={{ height: "3px", width: "60px" }}></div>
            <p className="lead text-muted">
              Our team consists of 15 dedicated professionals who drive our mission forward. 
              Over half of our employees are engaged in activities that support the IT
              evolution of the region, while one-third work specifically on the Program for the
              Rationalization of Organizational Spending on Goods and Services.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="row g-4 justify-content-center">
          {stats.map((stat, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm text-center py-4 hover-lift">
                <div className="card-body">
                  <div className="mb-3">
                    <i className={`fas ${stat.icon} fa-3x ${stat.color} opacity-75`}></i>
                  </div>
                  <h3 className="fw-bold display-5 mb-1 text-dark">{stat.value}</h3>
                  <p className="text-muted fw-bold text-uppercase small mb-0">
                    {stat.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamSection;