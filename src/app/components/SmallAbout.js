import React from "react";
import Image from "next/image";

function SmallAbout() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Text Content */}
        <div className="col-lg-6 text-center text-lg-start">
          <h6 className="text-danger text-uppercase mb-3">About Us</h6>
          <h1 className="mb-4">PMAK Kenya - Your Trusted Partner Since 2008</h1>
          <p className="mb-4">
            PMAK Kenya, established in 2008 by a visionary group of IEEE
            graduates, is at the forefront of performance management and
            technology integration. With the support of Netovations Group LLC,
            we have dedicated ourselves to revolutionizing how both private and
            public sectors operate. Our mission is clear: to provide training,
            consultancy, and project support that fosters innovation and
            efficiency in service delivery.
          </p>
          <ul className="list-unstyled mb-4">
            <li className="mb-2">
              <i className="fa fa-check text-success me-2"></i>
              Innovative training & consultancy
            </li>
            <li className="mb-2">
              <i className="fa fa-check text-success me-2"></i>
              Tailored IT solutions for private and public sectors
            </li>
            <li>
              <i className="fa fa-check text-success me-2"></i>
              Commitment to transparency and accountability
            </li>
          </ul>
        </div>

        {/* Image Section */}
        <div className="col-lg-6 text-center">
          <div className="position-relative">
            {/* Main Image */}
            <Image
              src="https://res.cloudinary.com/dawcadg7s/image/upload/v1768680415/agvsigqbefdluvhtxomy.png"
              alt="PMAK Office Environment"
              width={600}
              height={400}
              className="img-fluid rounded mb-3"
              style={{ width: "100%", height: "auto" }}
              priority
            />
            
            {/* Overlay Circular Image */}
            <div
              className="position-absolute rounded-circle overflow-hidden"
              style={{
                width: "100px",
                height: "100px",
                bottom: "-20px",
                right: "-20px",
                border: "5px solid white",
                zIndex: 1
              }}
            >
              <Image
                src="https://res.cloudinary.com/dawcadg7s/image/upload/v1768680483/paiwmjuztefdoogvhvyo.png" 
                alt="PMAK Team"
                width={100}
                height={100}
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SmallAbout;