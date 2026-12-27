import "./css/base.css";
import "./css/layout.css";
import "./css/components.css";
import "./css/responsive.css";
import "./css/contact.css";
import "./css/logo.css";
import "./css/pdfviewer.css";

import React, { useEffect, useState } from "react";

import Header from "./components/Header";
import NavBar, { MENU_ITEMS } from "./components/NavBar";
import Footer from "./components/Footer";

import BiographySection from "./components/sections/BiographySection";
import EducationSection from "./components/sections/EducationSection";
import ResearchWorkSection from "./components/sections/ResearchWorkSection";
import ResearchInterestSection from "./components/sections/ResearchInterestSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import HardSkills from "./components/sections/HardSkillsSection";
import Projects from "./components/sections/ProjectsSection";
import NewsSection from "./components/sections/NewsSection";
import CVSection from "./components/sections/CVSection";
import ServicesSection from "./components/sections/ServicesSection";
import CaseStudies from "./components/sections/CaseStudies";
import TutoringSection from "./components/sections/TutoringSection";
import ContactSection from "./components/ContactSection";
import PrivacySection from "./components/sections/privacy";

const ProjectsPage = () => (
  <>
    <CaseStudies />
    <Projects />
  </>
);

const SECTION_MAP = {
  "Services & Estimator": ServicesSection,
  Tutoring: TutoringSection,
  Biography: BiographySection,
  Education: EducationSection,
  Publications: ResearchWorkSection,
  Expertise: ResearchInterestSection,
  Experiences: ExperienceSection,
  Skills: HardSkills,
  Projects: ProjectsPage,
  News: NewsSection,
  "AI Estimator": ServicesSection,
  CV: CVSection,
  Contact: ContactSection,
  Privacy: PrivacySection,
};

const getInitialSection = () => {
  const hash = window.location.hash.replace(/^#/, "").toLowerCase();

  // Privacy is reached from the footer only, so it is not in MENU_ITEMS
  if (hash === "privacy") return "Privacy";

  const match = MENU_ITEMS.find(
    (item) => !item.disabled && !item.link && item.id === hash
  );
  return match ? match.label : "Biography";
};

function App() {
  const [activeSection, setActiveSection] = useState(getInitialSection);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveSection(getInitialSection());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleNavClick = (section = "Biography") => {
    setActiveSection(section);
    const match = MENU_ITEMS.find((item) => item.label === section);
    if (match?.id && window.location.hash !== `#${match.id}`) {
      window.history.replaceState(null, "", `#${match.id}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const ActiveComponent = SECTION_MAP[activeSection] || BiographySection;

  return (
    <div className="portfolio-app">
      <NavBar activeSection={activeSection} onNavClick={handleNavClick} />

      <div className="portfolio-shell">
        <Header />

        <div className="main-column">
          <div className="content-wrapper">
            <main id="content">
              <ActiveComponent />
            </main>
          </div>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;