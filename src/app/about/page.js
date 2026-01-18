import CallToAction from "../components/CallToAction";
import Achievements from "./components/Achievements";
import CompanyIntro from "./components/CompanyIntro";
import MissionVision from "./components/MissionVision";
import Offerings from "./components/Offerings";
import TeamSection from "./components/TeamSection";

export default function About() {
    return <>
        <CompanyIntro />
        <MissionVision />
        <TeamSection />
        <Offerings />
        <Achievements />
        <CallToAction />
    </>
}