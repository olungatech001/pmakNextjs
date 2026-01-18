import CallToAction from "./components/CallToAction";
import CentersOfExcellence from "./components/CentersOfExcellence";
import HeroSection from "./components/Hero";
import Impact from "./components/Impact";
import ServicesOverview from "./components/ServicesOverview";
import SmallAbout from "./components/SmallAbout";
import WhyChooseUs from "./components/WhyChooseUs";

export default function Home() {
  return <>
    <HeroSection />
    <SmallAbout />
    <Impact />
    <ServicesOverview />
    <CentersOfExcellence />
    <WhyChooseUs />
    <CallToAction />
  </>;
}
