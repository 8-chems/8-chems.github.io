import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Compass,
  FlaskConical,
  LayoutGrid,
  MessageSquare,
  Share2,
  Sparkles,
  Target,
} from "lucide-react";

const REMOTE_RESEARCH_URL =
  "https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/research_interests.json";

const ICON_MAP = {
  share: Share2,
  sparkles: Sparkles,
  message: MessageSquare,
  compass: Compass,
  flask: FlaskConical,
};

const FALLBACK_COLORS = ["#4f46e5", "#2563eb", "#059669", "#d97706", "#0891b2"];

const normalizeItem = (item, index) => ({
  id: item.id || `rd-${index}`,
  title: item.title || "Research Focus",
  shortTitle: item.shortTitle || item.title || "Focus",
  badge: item.badge || "",
  color: item.color || FALLBACK_COLORS[index % FALLBACK_COLORS.length],
  Icon: ICON_MAP[item.icon] || FlaskConical,
  summary: item.summary || "",
  bullets: item.topics || item.content || [],
  applications: Array.isArray(item.applications) ? item.applications : [],
  methods: Array.isArray(item.methods) ? item.methods : [],
});

const renderTopicText = (text) => {
  const colonIdx = text.indexOf(": ");
  if (colonIdx > 0 && colonIdx < 60) {
    return (
      <>
        <strong className="text-dark">{text.slice(0, colonIdx)}:</strong>{" "}
        {text.slice(colonIdx + 2)}
      </>
    );
  }
  return text;
};

const ResearchInterestSection = () => {
  const [items, setItems] = useState([]);
  const [activeTab, setActiveTab] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(REMOTE_RESEARCH_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        const normalized = list.map(normalizeItem);
        setItems(normalized);
        setActiveTab(normalized[0]?.id || "all");
      })
      .catch((err) => {
        console.error("Failed to load research interests:", err);
        setError("Unable to load R&D focus areas right now.");
      })
      .finally(() => setLoading(false));
  }, []);

  const displayedItems =
    activeTab === "all"
      ? items
      : items.filter((item) => item.id === activeTab);

  return (
    <section className="page active section-container" id="page-3">
      <div className="section-header text-center mb-4">
        <h2 className="section-title" id="research_interest_section">
          Research &amp; Development
        </h2>
        <p className="section-subtitle mb-0">
          Core R&amp;D pillars bridging scientific exploration and production AI.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner mx-auto mb-2" />
          <p className="text-muted text-center mb-0">
            Loading R&amp;D focus areas...
          </p>
        </div>
      ) : error ? (
        <div className="alert alert-warning mb-0">{error}</div>
      ) : (
        <>
          {/* Compact Tab Bar */}
          <div className="portfolio-toolbar card border-0 shadow-sm mb-4">
            <div
              className="skill-tabs-bar"
              role="tablist"
              aria-label="R&D focus tabs"
            >
              {items.map((item) => {
                const isActive = activeTab === item.id;
                const Icon = item.Icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`skill-tab-btn ${isActive ? "is-active" : ""}`}
                    style={
                      isActive
                        ? {
                            borderColor: item.color,
                            backgroundColor: `${item.color}12`,
                            color: item.color,
                          }
                        : undefined
                    }
                    onClick={() => setActiveTab(item.id)}
                  >
                    <Icon size={15} />
                    <span>{item.shortTitle}</span>
                  </button>
                );
              })}

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "all"}
                className={`skill-tab-btn ${
                  activeTab === "all" ? "is-active" : ""
                }`}
                style={
                  activeTab === "all"
                    ? {
                        borderColor: "#112f41",
                        backgroundColor: "rgba(17, 47, 65, 0.08)",
                        color: "#112f41",
                      }
                    : undefined
                }
                onClick={() => setActiveTab("all")}
              >
                <LayoutGrid size={15} />
                <span>All</span>
              </button>
            </div>
          </div>

          {/* Concise R&D Cards */}
          <div className="d-flex flex-column gap-3">
            {displayedItems.map((item) => {
              const Icon = item.Icon;
              return (
                <article
                  key={item.id}
                  role="tabpanel"
                  className="section-card"
                  style={{ borderLeft: `4px solid ${item.color}` }}
                >
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="skill-category-icon"
                        style={{
                          backgroundColor: `${item.color}15`,
                          color: item.color,
                        }}
                      >
                        <Icon size={18} />
                      </span>
                      <h3 className="h5 fw-bold text-dark mb-0">
                        {item.title}
                      </h3>
                    </div>

                    {item.badge && (
                      <span
                        className="portfolio-badge"
                        style={{
                          backgroundColor: `${item.color}16`,
                          color: item.color,
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {item.summary && (
                    <p className="text-secondary small mb-3">{item.summary}</p>
                  )}

                  {item.bullets.length > 0 && (
                    <ul className="rd-topic-list mb-0">
                      {item.bullets.map((point, idx) => (
                        <li key={idx}>
                          <CheckCircle2
                            size={15}
                            className="rd-topic-icon"
                            style={{ color: item.color }}
                          />
                          <span>{renderTopicText(point)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {(item.applications.length > 0 || item.methods.length > 0) && (
                    <div className="d-flex flex-column gap-2 mt-3 pt-3 border-top">
                      {item.applications.length > 0 && (
                        <div className="d-flex flex-wrap align-items-center gap-2">
                          <span className="small text-muted fw-semibold d-inline-flex align-items-center gap-1">
                            <Target size={13} style={{ color: item.color }} />
                            <span>Use Cases:</span>
                          </span>
                          {item.applications.map((app) => (
                            <span
                              key={app}
                              className="portfolio-badge"
                              style={{
                                backgroundColor: `${item.color}10`,
                                color: item.color,
                              }}
                            >
                              {app}
                            </span>
                          ))}
                        </div>
                      )}

                      {item.methods.length > 0 && (
                        <div className="d-flex flex-wrap gap-2">
                          {item.methods.map((method) => (
                            <span key={method} className="skill-pill">
                              {method}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
};

export default ResearchInterestSection;
