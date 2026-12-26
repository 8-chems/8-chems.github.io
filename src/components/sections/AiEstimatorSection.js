import React from "react";

const ESTIMATOR_URL =
  "https://8-chems.github.io/freelance-ai-platform/client/?embed=1&theme=light&name=Chemseddine%20Berbague";
const ESTIMATOR_FULL_URL =
  "https://8-chems.github.io/freelance-ai-platform/client/?theme=light&name=Chemseddine%20Berbague";

export default function AiEstimatorSection() {
  return (
    <section aria-label="AI Project Estimator & Skill Graph" style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
          marginBottom: "0.75rem",
        }}
      >
        <h2 style={{ margin: 0 }}>AI Project Estimator &amp; Skill Graph</h2>
        <a
          href={ESTIMATOR_FULL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-outline-primary"
        >
          Open in full tab ↗
        </a>
      </div>
      <iframe
        src={ESTIMATOR_URL}
        title="Chemseddine Berbague — AI Project Estimator & Skill Graph"
        style={{
          width: "100%",
          height: "85vh",
          border: "1px solid rgba(148, 163, 184, 0.35)",
          borderRadius: "12px",
          background: "#f4f5fa",
        }}
      />
    </section>
  );
}
