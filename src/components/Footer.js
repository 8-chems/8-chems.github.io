import React, { useEffect, useState } from "react";
import { Mail, MapPin, Phone, User } from "lucide-react";
import ConsentBanner from "./common/ConsentBanner";

const DATA_URL = "https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/info.json";

const Footer = () => {
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    fetch(DATA_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setFooterData)
      .catch((err) => console.error("Failed to load footer data:", err));
  }, []);

  const location = [footerData?.labName, footerData?.institution, footerData?.city]
    .filter(Boolean)
    .join(", ");

  return (
    <footer className="portfolio-footer">
      {footerData && (
        <div className="footer-wrapper">
          <p className="footer-item">
            <User size={15} aria-hidden="true" />
            <span>
              {footerData.name} &copy; {footerData.year || new Date().getFullYear()}
            </span>
          </p>

          {footerData.phone && (
            <p className="footer-item">
              <Phone size={15} aria-hidden="true" />
              <a href={`tel:${String(footerData.phone).replace(/[^+\d]/g, "")}`}>{footerData.phone}</a>
            </p>
          )}

          {footerData.email && (
            <p className="footer-item">
              <Mail size={15} aria-hidden="true" />
              <a href={`mailto:${footerData.email}`}>{footerData.email}</a>
            </p>
          )}

          {location && (
            <p className="footer-item">
              <MapPin size={15} aria-hidden="true" />
              {footerData.labUrl ? (
                <a href={footerData.labUrl} target="_blank" rel="noopener noreferrer">
                  {location}
                </a>
              ) : (
                <span>{location}</span>
              )}
            </p>
          )}
        </div>
      )}

      <p className="text-center mb-0">
        <a href={`${process.env.PUBLIC_URL}/privacy.html`}>Privacy</a>
      </p>

      {/* Outside the data check, so the banner shows even if the fetch fails. */}
      <ConsentBanner />
    </footer>
  );
};

export default Footer;