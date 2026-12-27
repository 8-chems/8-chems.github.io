import React, { useEffect, useRef, useState } from "react";
import Logo from "./sections/logo";
import "bootstrap-icons/font/bootstrap-icons.css";

export const MENU_ITEMS = [
  { id: "biography", icon: "house", label: "Biography", text: "Home" },
  { id: "services", icon: "calculator", label: "Services & Estimator", text: "Services & Quote", group: "Services" },
  { id: "tools", icon: "stars", label: "AI Estimator", group: "Services", highlight: true },
  { id: "projects", icon: "kanban", label: "Projects", text: "Case Studies" },
  { id: "experiences", icon: "briefcase", label: "Experiences", group: "About" },
  { id: "education", icon: "mortarboard", label: "Education", text:"Education & Certifications" , group: "About" },
  { id: "skills", icon: "tools", label: "Skills", group: "About" },
  { id: "research-interest", icon: "lightbulb", label: "Expertise", group: "About" },
  { id: "cv", icon: "file-earmark-person", label: "CV", group: "About" },
  { id: "research-work", icon: "journal-text", label: "Publications", group: "Research & Teaching" },
  { id: "tutoring", icon: "person-video3", label: "Tutoring", group: "Research & Teaching" },
  { id: "lectures", icon: "easel", label: "Lecture materials", link: "https://8-chems.github.io/lectures/", group: "Research & Teaching" },
  { id: "news", icon: "newspaper", label: "News" },
  { id: "contact", icon: "send", label: "Contact", text: "Let’s work together", cta: true },
];

const GROUP_ICONS = { Services: "grid", About: "person", "Research & Teaching": "book" };

const Icon = ({ name }) => (name ? <i className={`bi bi-${name} me-2`} aria-hidden="true" /> : null);

function NavBar({ activeSection, onNavClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const navRef = useRef(null);

  const closeMenus = () => {
    setOpenGroup(null);
    setIsMenuOpen(false);
  };

  // Close menus on Escape or on a click outside the navbar.
  useEffect(() => {
    const close = (e) => {
      if (e.type === "keydown" ? e.key !== "Escape" : navRef.current?.contains(e.target)) return;
      setOpenGroup(null);
      setIsMenuOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  const handleClick = (e, item) => {
    closeMenus();
    // External links and Ctrl/Cmd/Shift-clicks keep the browser's default behaviour.
    if (item.link || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    onNavClick(item.label);
    window.gtag?.("event", "nav_click", { menu_item: item.id });
  };

  const renderLink = (item, className) => {
    const isActive = activeSection === item.label;
    return (
      <a
        key={item.id}
        href={item.link || `#${item.id}`}
        target={item.link ? "_blank" : undefined}
        rel={item.link ? "noopener noreferrer" : undefined}
        className={`${className} ${item.highlight ? "fw-semibold text-primary-emphasis bg-primary-subtle rounded" : ""} ${isActive ? "active" : ""}`}
        aria-current={isActive ? "page" : undefined}
        onClick={(e) => handleClick(e, item)}
      >
        <Icon name={item.icon} />
        {item.text || item.label}
        {item.highlight && <span className="badge text-bg-warning ms-2">New</span>}
      </a>
    );
  };

  const visibleItems = MENU_ITEMS.filter((item) => !item.hidden);

  return (
    <nav ref={navRef} className="navbar navbar-expand-xl navbar-dark fixed-top shadow-sm portfolio-navbar">
      <div className="container-fluid">
        <a
          className="navbar-brand"
          href="#biography"
          aria-label="Home"
          onClick={(e) => handleClick(e, MENU_ITEMS[0])}
        >
          <Logo />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-controls="navbarToggler"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`} id="navbarToggler">
          <ul className="navbar-nav ms-auto mb-2 mb-xl-0 align-items-xl-center">
            {visibleItems.map((item, i) => {
              if (!item.group) {
                return (
                  <li className="nav-item" key={item.id}>
                    {renderLink(item, item.cta ? "nav-link nav-cta text-nowrap" : "nav-link text-nowrap")}
                  </li>
                );
              }
              // Render each group once, where its first item appears.
              if (visibleItems.findIndex((entry) => entry.group === item.group) !== i) return null;
              const children = visibleItems.filter((entry) => entry.group === item.group);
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
                    <Icon name={GROUP_ICONS[item.group]} />
                    {item.group}
                    {children.some((c) => c.highlight) && <span className="badge text-bg-warning ms-2">AI</span>}
                  </button>
                  <div className={`dropdown-menu ${isOpen ? "show" : ""}`}>
                    {children.map((entry) => renderLink(entry, "dropdown-item"))}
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