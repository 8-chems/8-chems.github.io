import React, { useState } from "react";
import LOGO from "./sections/logo";

export const MENU_ITEMS = [
  { id: "biography", label: "Biography" },
  { id: "services", label: "Services & Estimator" },
  { id: "projects", label: "Projects" },
  { id: "research-interest", label: "Expertise" },
  { id: "skills", label: "Skills" },
  { id: "experiences", label: "Experiences" },
  { id: "research-work", label: "Publications", group: "Research & Teaching" },
  { id: "tutoring", label: "Tutoring", group: "Research & Teaching" },
  { id: "lectures", label: "Lecture materials", link: "https://8-chems.github.io/lectures/", group: "Research & Teaching" },
  { id: "education", label: "Education", hidden: true },
  { id: "news", label: "News" },
  { id: "tools", label: "AI Estimator", hidden: true },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

function NavBar({ activeSection, onNavClick }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const [openGroup, setOpenGroup] = useState(null);

  const handleClick = (item) => {
    setOpenGroup(null);
    setIsCollapsed(false);
    if (item.link) {
      window.open(item.link, "_blank", "noopener,noreferrer");
    } else {
      onNavClick(item.label);
    }
  };

  return (
    <nav className="navbar navbar-expand-xl navbar-dark fixed-top shadow-sm portfolio-navbar">
      <div className="container-fluid">
        <a
          className="navbar-brand"
          href="#biography"
          onClick={(e) => {
            e.preventDefault();
            setIsCollapsed(false);
            onNavClick("Biography");
          }}
        >
          <LOGO />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsCollapsed((prev) => !prev)}
          aria-controls="navbarToggler"
          aria-expanded={isCollapsed}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse ${isCollapsed ? "show" : ""}`} id="navbarToggler">
          <ul className="navbar-nav ms-auto mb-2 mb-xl-0">
            {MENU_ITEMS.filter((item) => !item.hidden).map((item, i, visible) => {
              const link = (entry, className) => (
                <a
                  key={entry.id}
                  href={entry.link || `#${entry.id}`}
                  className={`${className} ${activeSection === entry.label ? "active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(entry);
                  }}
                >
                  {entry.label}
                </a>
              );
              if (!item.group) {
                return (
                  <li className="nav-item" key={item.id}>
                    {link(item, "nav-link")}
                  </li>
                );
              }
              if (visible[i - 1]?.group === item.group) return null;
              const children = visible.filter((entry) => entry.group === item.group);
              const isOpen = openGroup === item.group;
              const isActive = children.some((entry) => entry.label === activeSection);
              return (
                <li className="nav-item dropdown" key={item.group}>
                  <button
                    type="button"
                    className={`nav-link btn btn-link dropdown-toggle ${isActive ? "active" : ""}`}
                    aria-expanded={isOpen}
                    onClick={() => setOpenGroup(isOpen ? null : item.group)}
                  >
                    {item.group}
                  </button>
                  <div className={`dropdown-menu ${isOpen ? "show" : ""}`}>
                    {children.map((entry) => link(entry, "dropdown-item"))}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
