import React, { useEffect, useState } from "react";
import { Mail, MapPin, Phone, User } from "lucide-react";

const Footer = () => {
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/info.json")
      .then((res) => res.json())
      .then((data) => setFooterData(data))
      .catch((err) => console.error("Failed to load footer data:", err));
  }, []);

  if (!footerData) return null;

  return (
    <footer className="portfolio-footer">
      <div className="footer-wrapper">
        <p className="footer-item">
          <a href="#education">Education</a>
        </p>

        <p className="footer-item">
          <User size={15} />
          <span>
            {footerData.name} &copy; {footerData.year}
          </span>
        </p>

        {footerData.phone && (
          <p className="footer-item">
            <Phone size={15} />
            <span>{footerData.phone}</span>
          </p>
        )}

        {footerData.email && (
          <p className="footer-item">
            <Mail size={15} />
            <a href={`mailto:${footerData.email}`}>{footerData.email}</a>
          </p>
        )}

        {footerData.labName && (
          <p className="footer-item">
            <MapPin size={15} />
            <a href={footerData.labUrl} target="_blank" rel="noopener noreferrer">
              {footerData.labName}, {footerData.institution}, {footerData.city}
            </a>
          </p>
        )}
      </div>
    </footer>
  );
};

export default Footer;
