import React from "react";

const PerformanceLogicModel = () => {
  return (
    <div className="container py-5">
      {/* Introduction */}
      <section className="mb-5 text-center">
        <h2 className="display-6 fw-bold text-secondary mb-3">
          Performance Logic Model
        </h2>
        <div className="mx-auto bg-success mb-4" style={{ height: "3px", width: "80px" }}></div>
        <p className="lead text-muted mx-auto" style={{ maxWidth: "800px" }}>
          As the country’s largest think tank dedicated exclusively to
          government performance, PMAK works closely with government agencies to
          develop and implement meaningful performance measures using our proven 
          Logic Model methodology.
        </p>
      </section>

      {/* Logic Model Details */}
      <div className="row g-5 mb-5">
        <div className="col-lg-6">
          <h3 className="h4 text-secondary fw-bold">The Government Performance Logic Model</h3>
          <p className="text-muted">
            The schematic offers a conceptual view of the main components. It depicts how strategy is
            performed using a “top down” approach, while the bottom row illustrates the 
            implementation “flow” of the planned strategy.
          </p>
        </div>
        <div className="col-lg-6">
          <h3 className="h4 text-secondary fw-bold">Why Use It?</h3>
          <p className="text-muted">
            It bridges the gap between HQ and program management by illustrating the linkage 
            between capabilities, resources, outputs, and agency goals. It defines priorities that
            maximize the impact of program activities.
          </p>
        </div>
      </div>
      

      {/* SMART Criteria */}
      <section className="bg-light p-5 rounded shadow-sm">
        <h3 className="text-center mb-4 text-secondary fw-bold">
          SMART Performance Measurement Criteria
        </h3>
        <p className="text-center text-muted mb-5">
          For a performance measure to be effective, it must be:
        </p>
        
        <div className="row g-4">
            {[
                { title: "Specific", desc: "Indicates exactly what result is expected for accurate judgment." },
                { title: "Measurable", desc: "Result can be reported in quantitative or clear qualitative terms." },
                { title: "Accountable", desc: "Owned by a specific program or employee base with reasonable targets." },
                { title: "Results-Oriented", desc: "Aligned to the Logic Model and tracks important values or benefits." },
                { title: "Time-bound", desc: "Sets a specific time frame for results and timely reporting." }
            ].map((crit, idx) => (
                <div key={idx} className="col-md-4 col-lg-2 mx-auto">
                    <div className="text-center">
                        <div className="d-inline-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm mb-3" style={{width: '60px', height: '60px'}}>
                            <span className="fw-bold text-success">{crit.title[0]}</span>
                        </div>
                        <h5 className="fw-bold">{crit.title}</h5>
                        <p className="small text-muted">{crit.desc}</p>
                    </div>
                </div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default PerformanceLogicModel;