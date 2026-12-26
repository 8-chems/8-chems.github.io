import React, { useEffect, useState } from "react";
import { Github, Linkedin, MapPin, Pen } from "lucide-react";

const KaggleIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    style={{ fill: "none", stroke: "currentColor", strokeWidth: 2 }}
    aria-hidden="true"
  >
    <path d="M5 3v18M5 3l8 9-8 9" />
    <path d="M13 12h6a2 2 0 0 0 2-2V5" />
  </svg>
);

const SOCIAL_LINKS = [
  {
    href: "https://linkedin.com/in/8-chems",
    ariaLabel: "LinkedIn",
    Icon: Linkedin,
  },
  {
    href: "https://github.com/8-chems",
    ariaLabel: "GitHub",
    Icon: Github,
  },
  {
    href: "https://8-chems.blogspot.com",
    ariaLabel: "Blogger",
    Icon: Pen,
  },
  {
    href: "https://www.kaggle.com/bchems",
    ariaLabel: "Kaggle",
    Icon: KaggleIcon,
  },
];

const Header = () => {
  const [location, setLocation] = useState("Annaba, Algeria");

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/info.json")
      .then((res) => res.json())
      .then((data) => {
        if (data?.city) setLocation(data.city);
      })
      .catch((err) => {
        console.error("Error loading info.json:", err);
      });
  }, []);

  return (
    <header
      className="portfolio-sidebar"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(15, 37, 55, 0.72) 0%, rgba(15, 37, 55, 0.88) 100%), url(${
          process.env.PUBLIC_URL + "/images/annaba.jpg"
        })`,
      }}
    >
      <div className="intro">
        <img
          src={process.env.PUBLIC_URL + "/images/meme.jpeg"}
          alt="Chemseddine Berbague"
          className="sidebar-avatar"
        />
        <h1 className="sidebar-name">Chemseddine Berbague</h1>
        <p className="sidebar-role">Data Scientist &amp; Applied AI Engineer</p>
        <span className="sidebar-location">
          <MapPin size={14} />
          <span>{location}</span>
        </span>
      </div>

      <div className="socials-bottom">
        {SOCIAL_LINKS.map(({ href, ariaLabel, Icon }) => (
          <a
            key={ariaLabel}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            title={ariaLabel}
            className="social-icon"
          >
            <Icon size={19} />
          </a>
        ))}
      </div>
    </header>
  );
};

export default Header;
