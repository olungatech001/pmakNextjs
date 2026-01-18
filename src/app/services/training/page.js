import React from "react";
import OnSiteTraining from "./components/OnSiteTraining";
import Customization from "./components/Customization";
import AreasOfExpertise from "./components/AreasOfExpertise";
import PerformanceLogicModel from "./components/PerformanceLogicModel";
import Certification from "./components/Certification";
import CoreCoursesAndCapstone from "./components/CoreCoursesAndCapstone";

export const metadata = {
  title: 'Training Services | PMAK KENYA LIMITED',
  description: 'Explore our customized on-site training, performance management certification (CGPM), and expert workshops designed to enhance organizational capacity.',
};

export default function TrainingPage() {
  return (
    <main>
      {/* Page Header */}
      <div className="bg-success text-white py-5 text-center">
        <div className="container">
          <h1 className="display-4 fw-bold">Training & Certification</h1>
          <p className="lead opacity-90 mx-auto" style={{ maxWidth: "700px" }}>
            Empowering government and private sector professionals with
            skills to drive performance and innovation.
          </p>
        </div>
      </div>

      {/* Main Content Sections */}
      <OnSiteTraining />
      
      <div className="container">
        <hr className="my-5 opacity-25" />
      </div>

      <Customization />
      <AreasOfExpertise />
      
      {/* Visual Separator for Logic Model Section */}
      <div className="bg-light py-5">
         <PerformanceLogicModel />
      </div>

      <Certification />
      <CoreCoursesAndCapstone />
    </main>
  );
}