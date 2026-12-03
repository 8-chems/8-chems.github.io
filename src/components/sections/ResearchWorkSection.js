import React, { useEffect, useState } from "react";
import { Award, BookOpen, ExternalLink } from "lucide-react";

const ResearchWorkSection = () => {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/research.json")
      .then((res) => res.json())
      .then((data) => setPublications(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Error loading research.json:", err))
      .finally(() => setLoading(false));
  }, []);

  const selectedPub = publications.find((pub) => pub.isSelected);
  const otherPubs = publications.filter((pub) => !pub.isSelected);

  return (
    <section className="page active section-container" id="page-5">
      <div className="section-header text-center mb-4">
        <h2 className="section-title">Research Work</h2>
        <p className="section-subtitle mb-0">
          Selected scientific publications, journals, and conference papers.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner mx-auto mb-2" />
          <p className="text-muted text-center mb-0">Loading publications...</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-4">
          {selectedPub && (
            <article className="section-card border-primary border-opacity-25">
              <div className="d-flex align-items-center gap-2 text-primary fw-semibold small text-uppercase mb-2">
                <Award size={16} />
                <span>Selected Publication</span>
              </div>

              <h3 className="h5 fw-bold mb-2">
                {selectedPub.links?.[1]?.url || selectedPub.links?.[0]?.url ? (
                  <a
                    href={selectedPub.links[1]?.url || selectedPub.links[0]?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark"
                  >
                    {selectedPub.title}
                  </a>
                ) : (
                  selectedPub.title
                )}
              </h3>

              <p className="text-secondary small mb-1">{selectedPub.authors}</p>
              <p className="text-muted small mb-3">
                <em>{selectedPub.journal}</em> ({selectedPub.year})
              </p>

              <div className="d-flex flex-wrap gap-2">
                {selectedPub.links?.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={13} />
                  </a>
                ))}
              </div>
            </article>
          )}

          <div className="section-card">
            <h3 className="h5 fw-bold text-dark d-flex align-items-center gap-2 mb-3">
              <BookOpen size={18} className="text-primary" />
              <span>Publications</span>
            </h3>

            <div className="d-flex flex-column gap-3">
              {otherPubs.map((pub, index) => (
                <article
                  key={index}
                  className="p-3 rounded-3 bg-light border"
                >
                  <h4 className="h6 fw-bold text-dark mb-1">{pub.title}</h4>
                  <p className="small text-secondary mb-1">
                    <strong>Authors:</strong> {pub.authors}
                  </p>
                  <p className="small text-muted mb-2">
                    <strong>Venue:</strong> {pub.journal} &bull; <strong>{pub.year}</strong>
                  </p>
                  <div className="d-flex flex-wrap gap-2">
                    {pub.links?.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
                      >
                        <span>{link.label}</span>
                        <ExternalLink size={12} />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ResearchWorkSection;
