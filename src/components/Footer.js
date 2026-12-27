import React, { useEffect, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import ConsentBanner from "./common/ConsentBanner";
import "./css/Footer.css";

const DATA_URL = "https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/info.json";

const Footer = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    fetch(DATA_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => setData(json || {}))
      .catch((err) => {
        if (err.name !== "AbortError") console.error("Failed to load footer data:", err);
      });
    return () => controller.abort();
  }, []);

  const { name, year, email, phone, labName, institution, city, labUrl } = data;
  const location = [...new Set([labName, institution, city].filter(Boolean))].join(", ");

  const links = [
    email && { Icon: Mail, text: email, href: `mailto:${email}` },
    phone && !/x/i.test(phone) && { Icon: Phone, text: phone, href: `tel:${String(phone).replace(/[^+\d]/g, "")}` },
    location && { Icon: MapPin, text: location, href: labUrl, external: true },
  ].filter(Boolean);

  return (
    <footer className="portfolio-footer">
      <div className="footer-main">
        {name && <p className="footer-name">{name}</p>}
        {links.length > 0 && (
          <ul className="footer-links">
            {links.map(({ Icon, text, href, external }) => (
              <li key={text}>
                <Icon size={16} aria-hidden="true" />
                {href ? (
                  <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
                    {text}
                  </a>
                ) : (
                  <span>{text}</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="footer-bottom">
        <span>&copy; {year || new Date().getFullYear()} {name}</span>
        <a href={`${process.env.PUBLIC_URL}/privacy.html`}>Privacy</a>
      </div>

      <ConsentBanner />
    </footer>
  );
};

export default Footer;