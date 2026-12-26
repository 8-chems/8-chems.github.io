import React, { useEffect, useState } from "react";

const BiographySection = () => {
  const [bioHtml, setBioHtml] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/biography.json")
      .then((res) => res.json())
      .then((data) => {
        setBioHtml(data.bioHtml || "");
      })
      .catch((err) => console.error("Failed to load biography:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="page active section-container" id="page-1">
      <div className="section-header text-center mb-4">
        <h2 className="section-title" id="biography_section">
          Biography
        </h2>
        <p className="section-subtitle mb-0">
          Data science and applied AI, backed by research.
        </p>
      </div>

      <div className="section-card">
        {loading ? (
          <div className="text-center py-4">
            <div className="spinner mx-auto mb-2" />
            <p className="text-muted text-center mb-0">Loading biography...</p>
          </div>
        ) : (
          bioHtml && (
            <div
              className="bio-prose"
              dangerouslySetInnerHTML={{ __html: bioHtml }}
            />
          )
        )}

        <div className="d-flex flex-wrap gap-2 mb-4">
          <a className="btn btn-primary" href="#projects">See my case studies</a>
          <a className="btn btn-outline-primary" href="#services">See my services</a>
          <a className="btn btn-outline-primary" href="#contact">Discuss a project</a>
        </div>

        <div className="video-embed-wrapper">
          <iframe
            src="https://www.youtube.com/embed/oPVte6aMprI"
            title="Biography Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
};

export default BiographySection;
