import React, { useEffect, useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";

const ExperienceGroup = ({ title, icon: Icon, items }) => (
  <div className="mb-5">
    <h3 className="h5 fw-bold text-dark d-flex align-items-center gap-2 mb-3">
      <Icon size={20} className="text-primary" />
      <span>{title}</span>
    </h3>
    <div className="d-flex flex-column gap-3">
      {items.map(({ id, title: itemTitle, year, content }) => (
        <article key={id || itemTitle} className="section-card">
          <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
            <h4 className="h6 fw-bold text-dark mb-0">{itemTitle}</h4>
            {year && <span className="portfolio-badge badge-soft-indigo">{year}</span>}
          </div>
          <div
            className="text-secondary small mb-0"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </article>
      ))}
    </div>
  </div>
);

const ExperienceSection = () => {
  const [academicExperiences, setAcademicExperiences] = useState([]);
  const [professionalExperiences, setProfessionalExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/experiencedata.json")
      .then((res) => res.json())
      .then((data) => {
        setAcademicExperiences(data.academic || []);
        setProfessionalExperiences(data.professional || []);
      })
      .catch((err) => console.error("Failed to load experience data:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="page active section-container" id="page-4">
      <div className="section-header text-center mb-4">
        <h2 className="section-title" id="experiences_section">
          Experiences
        </h2>
        <p className="section-subtitle mb-0">
          Academic teaching, research positions, and industry roles.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner mx-auto mb-2" />
          <p className="text-muted text-center mb-0">Loading experiences...</p>
        </div>
      ) : (
        <>
          <ExperienceGroup
            title="Academic Experiences"
            icon={GraduationCap}
            items={academicExperiences}
          />
          <ExperienceGroup
            title="Professional Experiences"
            icon={Briefcase}
            items={professionalExperiences}
          />
        </>
      )}
    </section>
  );
};

export default ExperienceSection;
