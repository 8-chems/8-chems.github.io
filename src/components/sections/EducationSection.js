import React from "react";
import { Building2, ExternalLink, GraduationCap } from "lucide-react";

const DEGREES = [
  {
    degree: "PhD in Computer Science",
    year: "2021",
    institution: "Badji Mokhtar University, Annaba, Algeria",
    institutionUrl: "https://www.univ-annaba.dz",
    summary:
      "During my doctoral research, I focused on improving recommendation quality in e-commerce applications. I proposed a multi-objective genetic-based clustering algorithm to balance diversity, novelty, and relevance of recommendations—often conflicting quality metrics. This approach utilized optimization and data reduction techniques to group users into diverse clusters, achieving comparative results to similar methodologies.",
    links: [
      {
        label: "Slideshare Presentation",
        url: "https://www.slideshare.net/chemeseddineberbegue/study-of-relevancy-diversity-and-novelty-in-recommender-systems",
      },
    ],
    note: "Contact me to request a copy of my thesis.",
  },
  {
    degree: "MSc in Science and Technologies of Information and Communication",
    year: "2015",
    institution: "Badji Mokhtar University, Annaba, Algeria",
    institutionUrl: "https://www.univ-annaba.dz",
    summary:
      "In my Master's project, I developed a Java application to explore, query, and filter semantic knowledge from OWL/RDFS ontologies using SPARQL and association rule techniques. The validated results enriched the information system by reintegration.",
    links: [
      {
        label: "Slideshare Presentation",
        url: "https://www.slideshare.net/chemeseddineberbegue/ontologies-mining-using-association-rules",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/8-chems/OntologyMiner",
      },
    ],
  },
];

const EducationSection = () => {
  return (
    <section className="page active section-container" id="page-2">
      <div className="section-header text-center mb-4">
        <h2 className="section-title" id="education_section">
          Education
        </h2>
        <p className="section-subtitle mb-0">
          Academic degrees and graduate research milestones.
        </p>
      </div>

      <div className="d-flex flex-column gap-4">
        {DEGREES.map((item) => (
          <article key={item.degree} className="section-card">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
              <h3 className="h5 fw-bold text-dark d-flex align-items-center gap-2 mb-0">
                <GraduationCap size={20} className="text-primary flex-shrink-0" />
                <span>{item.degree}</span>
              </h3>
              <span className="portfolio-badge badge-soft-blue">{item.year}</span>
            </div>

            <p className="small text-muted d-flex align-items-center gap-2 mb-3">
              <Building2 size={15} className="flex-shrink-0" />
              <a
                href={item.institutionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary fw-medium"
              >
                {item.institution}
              </a>
            </p>

            <p className="text-secondary mb-3">{item.summary}</p>

            <div className="d-flex flex-wrap align-items-center gap-2">
              {item.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1"
                >
                  <span>{link.label}</span>
                  <ExternalLink size={13} />
                </a>
              ))}
              {item.note && <span className="small text-muted ms-1">{item.note}</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
