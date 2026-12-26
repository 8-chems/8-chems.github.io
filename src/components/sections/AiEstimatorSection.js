import React, { useState } from "react";

const ESTIMATOR_URL =
  "https://8-chems.github.io/freelance-ai-platform/client/?embed=1&theme=light&name=Chemseddine%20Berbague";
const ESTIMATOR_FULL_URL =
  "https://8-chems.github.io/freelance-ai-platform/client/?theme=light&name=Chemseddine%20Berbague";

export default function AiEstimatorSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      aria-labelledby="estimator-title"
      className="card border-2 border-primary bg-primary-subtle shadow p-4 mb-4"
    >
      <h3 id="estimator-title" className="h4 fw-bold mb-2">Estimate your project with AI</h3>
      <p className="mb-3">Describe what you need in the AI project estimator, then send me the result to discuss it.</p>
      <div className="d-flex flex-wrap gap-2">
        <button
          type="button"
          className="btn btn-primary btn-lg"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? "Close the estimator" : "Start your estimate"}
        </button>
        <a href={ESTIMATOR_FULL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-lg">
          Open in a new tab
        </a>
      </div>
      {isOpen && (
        <iframe
          src={ESTIMATOR_URL}
          title="AI project estimator and skill graph"
          className="w-100 border rounded mt-3 bg-white"
          style={{ height: "80vh" }}
        />
      )}
    </section>
  );
}
