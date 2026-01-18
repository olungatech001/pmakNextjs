import React from "react";
import Image from "next/image";

const CompanyIntro = () => {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Text Content */}
        <div className="col-lg-6 text-center text-lg-start">
          <h1 className="mb-4 display-6 fw-bold text-secondary">
            PMAK Kenya - Your Trusted Partner Since 2008
          </h1>
          <p className="mb-4 text-muted">
            PMAK Kenya is a private company that was created in 2008 by a group
            of innovative Graduates (Three IEEE Student Exhibitors from 3
            different Universities), With Support from Netovations Group LLC
            U.S.A CEO Dr. A. Gelman. From inception, PMAK has worked closely
            with both private government agencies on sector performances
            management reforms. With its officers designing initial Performance
            Contracting and Management System and the Enterprise Project
            Management Systems, a cornerstone for effective and efficient
            citizen service delivery platforms.
          </p>
          <p className="mb-4 text-muted">
            PMAK Kenya integrates focused strategy, creative design, effective
            technology, and efficient operations in every project -- bringing
            you IT solutions that work on your bottom-line.
          </p>
          <ul className="list-unstyled mb-4">
            <li className="mb-2 d-flex align-items-center justify-content-center justify-content-lg-start">
              <i className="fa fa-check-circle text-success me-2"></i>
              <span>As a creative enterprise</span>
            </li>
            <li className="mb-2 d-flex align-items-center justify-content-center justify-content-lg-start">
              <i className="fa fa-check-circle text-success me-2"></i>
              <span>As a technology systems integrator</span>
            </li>
            <li className="d-flex align-items-center justify-content-center justify-content-lg-start">
              <i className="fa fa-check-circle text-success me-2"></i>
              <span>As a solutions provider</span>
            </li>
          </ul>
        </div>

        {/* Images Column */}
        <div className="col-lg-6 text-center mt-4 mt-lg-0">
          <div className="position-relative d-inline-block">
            {/* Main Image */}
            <Image
              src="https://res.cloudinary.com/dawcadg7s/image/upload/v1768680415/agvsigqbefdluvhtxomy.png"
              alt="PMAK Team"
              width={600}
              height={400}
              className="img-fluid rounded shadow-lg"
              style={{ objectFit: "cover" }}
              unoptimized
            />
            
            {/* Overlay Small Image (Circle) */}
            <div 
              className="position-absolute rounded-circle overflow-hidden shadow"
              style={{
                width: "120px",
                height: "120px",
                bottom: "-30px",
                right: "-30px",
                border: "5px solid white",
                zIndex: 10
              }}
            >
              <Image
                src="https://res.cloudinary.com/dawcadg7s/image/upload/v1768680483/paiwmjuztefdoogvhvyo.png"
                alt="Detail view"
                width={120}
                height={120}
                style={{ objectFit: "cover" }}
                unoptimized
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyIntro;