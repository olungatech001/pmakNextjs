import React from "react";

const CoreCoursesAndCapstone = () => {
  // Data for courses to keep code clean
  const courses = [
    {
      title: "Strategic Planning",
      description: "Planning is the most important stage of any program. Learn to think strategically using PMAK's preferred planning methodology, the Logic Model.",
      icon: "fa-chess-board"
    },
    {
      title: "Developing Performance Measures",
      description: "Learn to create measures that are linked to your strategy and give you useful, actionable data (KPIs) to determine success.",
      icon: "fa-ruler-combined"
    },
    {
      title: "Performance-Based Budgeting",
      description: "Align your budget to your goals. PMAK uses a Ten-Step Methodology for developing a performance-based budget using the Logic Model.",
      icon: "fa-calculator"
    }
  ];

  return (
    <div className="container py-5">
      {/* Core Courses Section */}
      <section className="mb-5">
        <h2 className="text-center mb-5 text-secondary fw-bold">The Core Courses</h2>
        <div className="row g-4">
          {courses.map((course, index) => (
            <div key={index} className="col-md-4">
              <div className="card h-100 border-0 shadow-sm hover-lift">
                <div className="card-body p-4 text-center text-md-start">
                  <div className="mb-3 text-success">
                    <i className={`fas ${course.icon} fa-2x`}></i>
                  </div>
                  <h4 className="card-title fw-bold text-dark h5 mb-3">{course.title}</h4>
                  <p className="card-text text-muted small">
                    {course.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <hr className="my-5 opacity-25" />

      {/* Capstone Project Section */}
      <section className="row g-5 align-items-center mb-5">
        <div className="col-lg-6">
            <h2 className="text-secondary fw-bold mb-3">The Capstone Project</h2>
            <p className="text-muted mb-4">
              Most certification candidates use a real project from their agency,
              using the time and expert advice to meet real deadlines. 
              This practical approach ensures immediate return on investment for your organization.
            </p>
            
            <div className="bg-light p-4 rounded border-start border-success border-4">
                <h5 className="fw-bold mb-3">Sample Projects Include:</h5>
                <ul className="list-unstyled mb-0">
                    <li className="mb-2"><i className="fas fa-check text-success me-2"></i> Revising the Strategic Planning Project</li>
                    <li className="mb-2"><i className="fas fa-check text-success me-2"></i> Development of New Performance Measures</li>
                    <li className="mb-0"><i className="fas fa-check text-success me-2"></i> Security and Facilities Program Evaluation (KIPPRA)</li>
                </ul>
            </div>
        </div>
        <div className="col-lg-6">
             {/* Additional Specialized Training Card */}
             <div className="card border-0 shadow bg-secondary text-white">
                 <div className="card-body p-5">
                     <div className="mb-3"><i className="fas fa-leaf fa-3x text-warning"></i></div>
                     <h3 className="card-title fw-bold">Environmental Management</h3>
                     <p className="card-text opacity-90">
                        We also offer specialized training focused on ensuring organizations 
                        comply with best practices for managing and improving natural resources 
                        and sustainability targets.
                     </p>
                 </div>
             </div>
        </div>
      </section>
    </div>
  );
};

export default CoreCoursesAndCapstone;