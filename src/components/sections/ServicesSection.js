import React, { useEffect, useState } from "react";

import AiEstimatorSection from "./AiEstimatorSection";

const URL = "https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/services.json";

const ServicesSection = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(URL)
      .then((res) => res.json())
      .then((data) => setItems(Array.isArray(data) ? data.filter((i) => i.deliverables) : []))
      .catch((err) => console.error("Failed to load services.json:", err));
  }, []);

  return (
    <section className="section-container mb-4">
      <div className="section-header text-center mb-4">
        <h2 className="section-title">Services</h2>
        <p className="section-subtitle mb-0">What I can build with you.</p>
      </div>
      <AiEstimatorSection />
      <div className="row row-cols-1 row-cols-md-2 g-3">
        {items.map((item) => (
          <div className="col" key={item.title}>
            <article className="section-card h-100">
              <h3 className="h6 fw-bold">{item.title}</h3>
              <p className="small text-secondary">{item.description}</p>
              <div className="d-flex flex-wrap gap-2">
                {(item.deliverables || []).map((x) => (
                  <span key={x} className="skill-pill">{x}</span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
      <div className="text-center mt-4">
        <a className="btn btn-primary" href="#contact">Discuss a project</a>
      </div>
    </section>
  );
};

export default ServicesSection;
