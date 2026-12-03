import React, { useState } from "react";
import LOGO from "./sections/logo";

export const MENU_ITEMS = [
  { id: "biography", label: "Biography" },
  { id: "education", label: "Education" },
  { id: "research-interest", label: "Research Interest" },
  { id: "experiences", label: "Experiences" },
  { id: "research-work", label: "Research Work" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "news", label: "News" },
  { id: "tools", label: "Tools", disabled: true },
  { id: "lectures", label: "Lectures", link: "https://8-chems.github.io/lectures/" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

function NavBar({ activeSection, onNavClick }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleClick = (item) => {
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
            {MENU_ITEMS.map((item) => (
              <li className="nav-item" key={item.id}>
                <a
                  href={item.link || `#${item.id}`}
                  className={`nav-link ${activeSection === item.label ? "active" : ""} ${
                    item.disabled ? "disabled" : ""
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (!item.disabled) handleClick(item);
                  }}
                  aria-disabled={item.disabled}
                  tabIndex={item.disabled ? -1 : 0}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
