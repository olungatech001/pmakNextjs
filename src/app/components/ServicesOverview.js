import React from "react";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    id: "01",
    title: "Research",
    description:
      "Through extensive surveys and focus groups, the Centre has created and maintained a measures database for apples-to-apples comparisons of government program results.",
    image: "https://res.cloudinary.com/dawcadg7s/image/upload/v1768681448/ld3ut03xe7nvvvktqffy.png", 
  },
  {
    id: "02",
    title: "Training",
    description:
      "PMAK offers over 50 open enrollment courses annually and can bring any course on-site. Intensive, methodology-based courses include step-by-step processes to improve organizational management capacity.",
    image: "https://res.cloudinary.com/dawcadg7s/image/upload/v1768681682/my1y7jeb1voe1vov1zwo.png",
  },
  {
    id: "03",
    title: "Certification",
    description:
      "Government managers and Performance Contracting Co-ordinators are now required to receive formal certification. Programs are customized to meet the demands of numerous functions in government.",
    image: "https://res.cloudinary.com/dawcadg7s/image/upload/v1768682177/bgmlalicci7f1phenjjz.png",
  },
  {
    id: "04",
    title: "Policy Forums",
    description:
      "As a thought leader in government management reform, PMAK hosts quarterly policy forums to provide decision makers ideas on the latest reforms, mandates and best management practices.",
    image: "https://res.cloudinary.com/dawcadg7s/image/upload/v1768682741/c7opulpbclvlk6qu2jki.png",
  },
  {
    id: "05",
    title: "Consulting",
    description:
      "The Centre's consulting services provide access to comprehensive and experience-tested methodologies for government and private firms to achieve radical transformations.",
    image: "https://res.cloudinary.com/dawcadg7s/image/upload/v1768683030/xmczwtisoviwwpxm3cnz.png",
  },
];

const ServicesOverview = () => {
  return (
    <div className="container py-5">
      <h2 className="mb-5 display-6 fw-medium text-center text-secondary">
        Our Services
      </h2>
      <p className="lead text-center fw-medium mb-5">
        Dedicated to the principles of performance, transparency and
        accountability in the public and private sector, PMAK offers the
        following services:
      </p>
      <div className="row">
        {services.map((service, index) => (
          <div
            key={index}
            className={`${
              index < 3 ? "col-md-4" : "col-md-6"
            } mb-4 d-flex align-items-stretch`}
          >
            <div className="card h-100 d-flex flex-column shadow-lg bg-light text-dark border-0">
              <div style={{ position: "relative", height: "200px", width: "100%" }}>
                <Image
                  src={service.image}
                  alt={service.title}
                  fill // This makes the image fill the container
                  style={{ objectFit: "cover", objectPosition: "center" }}
                  className="card-img-top rounded-top"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              
              <div className="card-body d-flex flex-column p-4">
                <div className="d-flex align-items-center mb-3">
                  <span className="display-4 text-secondary opacity-25 fw-bold me-3">
                    {service.id}
                  </span>
                  <h4 className="card-title fw-bold mb-0">{service.title}</h4>
                </div>
                
                <p className="card-text text-muted mb-4 flex-grow-1">
                  {service.description}
                </p>
                
                <Link
                  href={`/services/${service.title
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  className="btn btn-secondary text-light mt-auto px-4 py-2"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesOverview;