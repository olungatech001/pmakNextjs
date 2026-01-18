import React from "react";

const Customization = () => {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 mb-4">
            <h2 className="fw-bold text-secondary mb-3">Customization</h2>
            <div className="bg-success mb-3" style={{ width: "50px", height: "3px" }}></div>
            <p className="text-muted">
              We realize that not all obstacles can be overcome by applying an
              “off-the-shelf solution.” While many training providers will offer you
              some variation of their standard training, The PMAK’s subject matter
              experts will work with you and your team to examine your programs and
              determine your exact areas of need.
            </p>
          </div>
          <div className="col-lg-6">
            <div className="p-4 bg-light rounded border-start border-success border-5 shadow-sm">
              <p className="fst-italic text-secondary mb-0">
                "The identification of real-life examples will create a learning
                atmosphere that resonates with participants while at the same time
                providing immediate return on your training investment."
              </p>
            </div>
            <p className="mt-4 text-muted">
              Using interactive exercises that employ actual projects or scenarios
              from your organization, instructors can address specific challenges and
              align the curriculum of each session to your objectives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Customization;