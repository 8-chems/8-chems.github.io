import React, { useEffect, useState } from "react";

const URL = "https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/case_studies.json";

const CaseStudies = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(URL)
      .then((res) => res.json())
      .then((data) => setItems(Array.isArray(data) ? data.filter((i) => i.solution) : []))
      .catch((err) => console.error("Failed to load case_studies.json:", err));
  }, []);

  return (
    <section className="section-container mb-4">
      <div className="section-header text-center mb-4">
        <h2 className="section-title">Selected projects</h2>
        <p className="section-subtitle mb-0">The problem and how it was solved.</p>
      </div>
      <div className="row row-cols-1 row-cols-md-2 g-3">
        {items.map((item) => (
          <div className="col" key={item.title}>
            <article className="section-card h-100">
              <h3 className="h6 fw-bold">{item.title}</h3>
              <p className="small mb-2"><strong>Problem:</strong> {item.context}</p>
              <p className="small"><strong>Solution:</strong> {item.solution}</p>
              <div className="d-flex flex-wrap gap-2">
                {(item.tech || []).map((x) => (
                  <span key={x} className="skill-pill">{x}</span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div> 
    </section>
  );
};

export default CaseStudies;
