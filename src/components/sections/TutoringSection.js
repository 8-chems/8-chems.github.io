import React from "react";

const OFFERS = [
  { title: "One-to-one tutoring", text: "Python, statistics and machine learning, at your level and on your questions." },
  { title: "Team sessions", text: "Practical data science for professionals, built around your field and use cases." },
  { title: "Applied consulting", text: "Frame a problem, review your data and approach, and plan the next steps." },
];

const TutoringSection = () => (
  <section className="page active section-container">
    <div className="section-header text-center mb-4">
      <h2 className="section-title">Tutoring and consulting</h2>
      <p className="section-subtitle mb-0">Data science and its applications, for professionals.</p>
    </div>
    <div className="d-flex flex-column gap-3">
      {OFFERS.map(({ title, text }) => (
        <article className="section-card" key={title}>
          <h3 className="h6 fw-bold">{title}</h3>
          <p className="small text-secondary mb-0">{text}</p>
        </article>
      ))}
    </div>
    <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
      <a className="btn btn-primary" href="#contact">Ask about tutoring</a>
      <a className="btn btn-outline-primary" href="https://8-chems.github.io/lectures/" target="_blank" rel="noopener noreferrer">
        Browse lecture materials
      </a>
    </div>
  </section>
);

export default TutoringSection;
