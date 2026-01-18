import React from "react";

const Impact = () => {
  const stats = [
    {
      id: 1,
      icon: "fa-check",
      count: "15",
      label: "Years Experience",
    },
    {
      id: 2,
      icon: "fa-thumbs-up",
      count: "98%",
      label: "Client Satisfaction Rate",
    },
    {
      id: 3,
      icon: "fa-smile",
      count: "1000+",
      label: "Satisfied Clients",
    },
    {
      id: 4,
      icon: "fa-tasks",
      count: "200+",
      label: "Completed Projects",
    },
  ];

  return (
    // Note: You can replace 'green' with 'var(--bs-success)' if you want to match your Bootstrap theme perfectly
    <div style={{ backgroundColor: "green", color: "white" }} className="py-5">
      <div className="container">
        <div className="row text-center">
          {stats.map((stat, index) => (
            <div 
              key={stat.id} 
              className={`col-md-3 ${index < stats.length - 1 ? "mb-4 mb-md-0" : ""}`}
            >
              <i className={`fa ${stat.icon} fa-3x mb-2`}></i>
              <h2 className="mb-1 fw-bold">{stat.count}</h2>
              <p className="mb-0 text-white-50 text-uppercase fw-bold" style={{ fontSize: "0.9rem" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Impact;