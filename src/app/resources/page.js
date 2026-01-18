import React from "react";

export const metadata = {
  title: 'Resources & Downloads | PMAK KENYA LIMITED',
  description: 'Download official PMAK Kenya documents including Strategic Plans, Annual Reports, Performance Contracting Guidelines, and Training Calendars.',
};

const ResourcesContent = () => {
  const resources = [
    // {
    //   id: 1,
    //   name: "Strategic Plan 2025-2030",
    //   description: "A comprehensive overview of PMAK's strategic direction and goals for the next five years.",
    //   file: "/resources/strategic-plan.pdf", // Ensure this file exists in public/resources/
    //   type: "pdf"
    // },
  ];

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5 display-6 fw-bold text-secondary">
        PMAK Kenya Resources
      </h2>
      
      {resources.length === 0 ? (
        <div className="text-center py-5">
            <div className="mb-3">
                <i className="fas fa-folder-open fa-3x text-muted opacity-50"></i>
            </div>
            <p className="lead text-muted">No resources available for download at the moment. Please check back later.</p>
        </div>
      ) : (
        <div className="row g-4">
          {resources.map((resource) => (
            <div key={resource.id} className="col-md-6">
              <div className="card h-100 shadow-sm border-0 bg-light">
                <div className="card-body d-flex flex-column p-4">
                  <div className="d-flex align-items-start mb-3">
                    <div className="me-3">
                        {/* Dynamic Icon based on file type */}
                        {resource.type === 'pdf' ? (
                            <i className="fas fa-file-pdf fa-2x text-danger"></i>
                        ) : (
                            <i className="fas fa-file-alt fa-2x text-primary"></i>
                        )}
                    </div>
                    <div>
                        <h5 className="card-title fw-bold text-dark">{resource.name}</h5>
                        <p className="card-text text-muted mb-4">
                            {resource.description}
                        </p>
                    </div>
                  </div>
                  
                  {/* mt-auto pushes the button to the bottom of the card */}
                  <div className="mt-auto text-end">
                      <a 
                        href={resource.file} 
                        download 
                        className="btn btn-outline-success rounded-pill px-4 fw-bold"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="fas fa-download me-2"></i>
                        Download
                      </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResourcesContent;