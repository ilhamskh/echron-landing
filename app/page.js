import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Market from "./components/Market";
import BusinessModel from "./components/BusinessModel";
import Traction from "./components/Traction";
import Technology from "./components/Technology";
import Team from "./components/Team";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <hr className="section-divider" />
        <Problem />
        <hr className="section-divider" />
        <Solution />
        <hr className="section-divider" />
        <HowItWorks />
        <hr className="section-divider" />
        <Features />
        <hr className="section-divider" />
        <Market />
        <hr className="section-divider" />
        <BusinessModel />
        <hr className="section-divider" />
        <Traction />
        <hr className="section-divider" />
        <Technology />
        <hr className="section-divider" />
        <Team />
        <hr className="section-divider" />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
