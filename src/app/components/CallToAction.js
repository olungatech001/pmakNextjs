import Link from "next/link";

export default function CallToAction() {
  return (
    <div>
      <div 
        className="first-call-to-action d-flex align-items-center justify-content-center text-center py-5 bg-success text-white"
        style={{
             // Optional: Add a subtle texture or pattern here if desired
             position: "relative",
             overflow: "hidden"
        }}
      >
        <div className="container position-relative" style={{ zIndex: 1 }}>
          <h4 className="mb-4 display-6 fw-normal">
            Ready to Enhance Your Organization's Performance? 
            <br className="d-none d-md-block" />
            <span className="fs-5 d-block mt-3 fw-light">
                Contact us today to learn how PMAK Kenya can support your journey
                towards modernization and efficiency.
            </span>
          </h4>
          
          <Link 
            href="/contact" 
            className="btn btn-secondary text-light btn-lg px-5 py-3 rounded-pill fw-bold shadow"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}