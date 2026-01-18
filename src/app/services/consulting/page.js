import React from "react";
import ConsultingIntro from "./components/ConsultingIntro";
import PerformanceSection from "./components/PerformanceSection";
import StrategyAndResources from "./components/StrategyAndResources";
import ManagementAndImprovement from "./components/ManagementAndImprovement";

export const metadata = {
    title: 'Consulting Services | PMAK KENYA LIMITED',
    description: 'Expert consulting for government and private sectors in Strategic Planning, Performance Measurement, Human Capital, and Project Management.',
};

export default function ConsultingPage() {
    return (
        <main>
            {/* Hero Section */}
            <div className="bg-success text-white py-5 text-center">
                <div className="container">
                    <h1 className="display-4 fw-bold">Consulting Services</h1>
                    <p className="lead opacity-90 mx-auto" style={{ maxWidth: "800px" }}>
                        Experience-tested methodologies for achieving positive transformations
                        within your programs and workforce.
                    </p>
                </div>
            </div>

            <div className="container py-5">
                <ConsultingIntro />

                <hr className="my-5 opacity-25" />

                <PerformanceSection />

                <hr className="my-5 opacity-25" />

                <StrategyAndResources />

                <hr className="my-5 opacity-25" />

                <ManagementAndImprovement />

            </div>
        </main>
    );
}