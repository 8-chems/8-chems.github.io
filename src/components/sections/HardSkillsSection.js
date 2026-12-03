import React, { useEffect, useMemo, useState } from "react";
import {
  BarChart2,
  BarChart3,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FolderKanban,
  Layers,
  Network,
  Package,
  Search,
  Sigma,
  Users,
  Wrench,
  X,
} from "lucide-react";
import {
  CategoryBarChart,
  DomainRadarChart,
  SkillTaxonomyTree,
} from "./SkillGraphs";

const REMOTE_HARDSKILLS_URL =
  "https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/hardskills.json";

const TOOLING_TAB_ID = "tooling-ecosystem";
const TOOLING_TAB_COLOR = "#475569";

const FALLBACK_COLORS = [
  "#2563eb",
  "#7c3aed",
  "#059669",
  "#d97706",
  "#dc2626",
  "#0891b2",
];

const ICON_BY_NAME = {
  sigma: Sigma,
  cpu: Cpu,
  database: Database,
  cloud: Cloud,
  barchart: BarChart2,
  users: Users,
  code: Code2,
  folder: FolderKanban,
  package: Package,
  wrench: Wrench,
  layers: Layers,
};

const normalizeCategory = (cat, index) => ({
  id: cat.id || `cat-${index}`,
  category: cat.category || cat.title || "Domain",
  shortLabel: cat.shortLabel || cat.category || cat.title || "Domain",
  color: cat.color || FALLBACK_COLORS[index % FALLBACK_COLORS.length],
  Icon: ICON_BY_NAME[cat.icon] || Layers,
  groups: Array.isArray(cat.groups) ? cat.groups : [],
});

const HardSkills = () => {
  const [skillsData, setSkillsData] = useState([]);
  const [legacyTools, setLegacyTools] = useState([]);
  const [activeTabId, setActiveTabId] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [graphView, setGraphView] = useState("analytics");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(REMOTE_HARDSKILLS_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        const domainItems = list
          .filter((item) => Array.isArray(item.groups) && item.groups.length > 0)
          .map(normalizeCategory);
        const toolItems = list.filter(
          (item) => Array.isArray(item.tools) && item.tools.length > 0
        );

        setSkillsData(domainItems);
        setLegacyTools(toolItems);
        setActiveTabId(domainItems[0]?.id || (toolItems.length > 0 ? TOOLING_TAB_ID : ""));
      })
      .catch((err) => {
        console.error("Failed to load hardskills.json:", err);
        setError("Unable to load skills data right now.");
      })
      .finally(() => setLoading(false));
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const handleSelectFromGraph = (categoryId) => {
    if (categoryId && categoryId !== "all") {
      setActiveTabId(categoryId);
      setSearchQuery("");
    }
  };

  const displayedCategories = useMemo(() => {
    if (!isSearching) {
      if (activeTabId === TOOLING_TAB_ID) return [];
      const activeCat =
        skillsData.find((cat) => cat.id === activeTabId) || skillsData[0];
      return activeCat ? [activeCat] : [];
    }

    return skillsData
      .map((cat) => {
        if (cat.category.toLowerCase().includes(normalizedQuery)) {
          return cat;
        }
        const matchingGroups = cat.groups
          .map((grp) => {
            const groupMatches = grp.name
              .toLowerCase()
              .includes(normalizedQuery);
            const matchingSkills = groupMatches
              ? grp.skills
              : grp.skills.filter((s) =>
                  s.toLowerCase().includes(normalizedQuery)
                );
            return { ...grp, skills: matchingSkills };
          })
          .filter((grp) => grp.skills.length > 0);

        return { ...cat, groups: matchingGroups };
      })
      .filter((cat) => cat.groups.length > 0);
  }, [skillsData, activeTabId, isSearching, normalizedQuery]);

  const displayedToolGroups = useMemo(() => {
    if (!isSearching) {
      return activeTabId === TOOLING_TAB_ID ? legacyTools : [];
    }

    return legacyTools
      .map((group) => {
        if ((group.title || "").toLowerCase().includes(normalizedQuery)) {
          return group;
        }
        const matchingTools = (group.tools || []).filter((t) =>
          (t.name || "").toLowerCase().includes(normalizedQuery)
        );
        return { ...group, tools: matchingTools };
      })
      .filter((group) => (group.tools || []).length > 0);
  }, [activeTabId, isSearching, legacyTools, normalizedQuery]);

  const hasResults =
    displayedCategories.length > 0 || displayedToolGroups.length > 0;

  return (
    <section className="page active section-container" id="page-6">
      <div className="section-header text-center mb-4">
        <h2 className="section-title" id="dev_skills">
          Skills &amp; Technologies
        </h2>
        <p className="section-subtitle mb-0">
          Full-stack Data Science, Machine Learning, Cloud Infrastructure, and
          Business Analytics capabilities.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner mx-auto mb-2" />
          <p className="text-muted text-center mb-0">Loading skills...</p>
        </div>
      ) : error ? (
        <div className="alert alert-warning mb-0">{error}</div>
      ) : (
        <>
          {/* Interactive Graph Card */}
          {skillsData.length > 0 && (
            <div className="section-card mb-4">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 pb-3 border-bottom">
                <div>
                  <h3 className="h6 fw-bold text-dark mb-1">
                    {graphView === "analytics"
                      ? "Domain Coverage Radar & Breakdown"
                      : "Interactive Skill Taxonomy Tree"}
                  </h3>
                  <p className="small text-muted mb-0">
                    {graphView === "analytics"
                      ? "Select any domain vertex or bar to switch the active skill tab below."
                      : "Hover or click a domain node to inspect its sub-disciplines."}
                  </p>
                </div>

                <div
                  className="btn-group btn-group-sm"
                  role="group"
                  aria-label="Skill graph view mode"
                >
                  <button
                    type="button"
                    className={`btn btn-outline-primary d-inline-flex align-items-center gap-1 ${
                      graphView === "analytics" ? "active" : ""
                    }`}
                    onClick={() => setGraphView("analytics")}
                  >
                    <BarChart3 size={14} />
                    <span>Radar &amp; Bars</span>
                  </button>
                  <button
                    type="button"
                    className={`btn btn-outline-primary d-inline-flex align-items-center gap-1 ${
                      graphView === "network" ? "active" : ""
                    }`}
                    onClick={() => setGraphView("network")}
                  >
                    <Network size={14} />
                    <span>Skill Tree</span>
                  </button>
                </div>
              </div>

              {graphView === "analytics" ? (
                <div className="row g-4 align-items-center">
                  <div className="col-lg-6">
                    <DomainRadarChart
                      categories={skillsData}
                      selectedId={isSearching ? "" : activeTabId}
                      onSelectCategory={handleSelectFromGraph}
                    />
                  </div>
                  <div className="col-lg-6">
                    <CategoryBarChart
                      categories={skillsData}
                      selectedId={isSearching ? "" : activeTabId}
                      onSelectCategory={handleSelectFromGraph}
                    />
                  </div>
                </div>
              ) : (
                <SkillTaxonomyTree
                  categories={skillsData}
                  selectedId={isSearching ? "" : activeTabId}
                  onSelectCategory={handleSelectFromGraph}
                />
              )}
            </div>
          )}

          {/* Domain Tabs & Search Bar */}
          <div className="portfolio-toolbar card border-0 shadow-sm mb-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <div className="input-group input-group-sm flex-grow-1">
                <span className="input-group-text bg-white text-muted">
                  <Search size={15} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search any skill or tool across all tabs (e.g. PyTorch, SPARQL, Mamba, BigQuery, Weka)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {!isSearching ? (
              <div
                className="skill-tabs-bar"
                role="tablist"
                aria-label="Skill domain tabs"
              >
                {skillsData.map((cat) => {
                  const Icon = cat.Icon;
                  const isActive = activeTabId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`skill-tab-btn ${isActive ? "is-active" : ""}`}
                      style={
                        isActive
                          ? {
                              borderColor: cat.color,
                              backgroundColor: `${cat.color}12`,
                              color: cat.color,
                            }
                          : undefined
                      }
                      onClick={() => setActiveTabId(cat.id)}
                    >
                      <Icon size={15} />
                      <span>{cat.shortLabel}</span>
                    </button>
                  );
                })}

                {legacyTools.length > 0 && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTabId === TOOLING_TAB_ID}
                    className={`skill-tab-btn ${
                      activeTabId === TOOLING_TAB_ID ? "is-active" : ""
                    }`}
                    style={
                      activeTabId === TOOLING_TAB_ID
                        ? {
                            borderColor: TOOLING_TAB_COLOR,
                            backgroundColor: `${TOOLING_TAB_COLOR}12`,
                            color: TOOLING_TAB_COLOR,
                          }
                        : undefined
                    }
                    onClick={() => setActiveTabId(TOOLING_TAB_ID)}
                  >
                    <Wrench size={15} />
                    <span>Tools &amp; Languages</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="small text-muted">
                Searching across all tabs for{" "}
                <strong>&ldquo;{searchQuery}&rdquo;</strong>
              </div>
            )}
          </div>

          {/* Active Tab Panel (or Matching Search Results) */}
          {hasResults ? (
            <div className="d-flex flex-column gap-4">
              {displayedCategories.map((cat) => {
                const Icon = cat.Icon;

                return (
                  <article
                    key={cat.id}
                    role="tabpanel"
                    className="section-card skill-category-card"
                    style={{ borderLeft: `4px solid ${cat.color}` }}
                  >
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 pb-2 border-bottom">
                      <div className="d-flex align-items-center gap-2">
                        <span
                          className="skill-category-icon"
                          style={{
                            backgroundColor: `${cat.color}15`,
                            color: cat.color,
                          }}
                        >
                          <Icon size={18} />
                        </span>
                        <h3 className="h5 fw-bold text-dark mb-0">
                          {cat.category}
                        </h3>
                      </div>
                    </div>

                    <div className="skill-subgroups-grid">
                      {cat.groups.map((group) => (
                        <div key={group.name} className="skill-subgroup-box">
                          <div className="skill-subgroup-header">
                            <span>{group.name}</span>
                          </div>
                          <div className="d-flex flex-wrap gap-2">
                            {group.skills.map((skill) => {
                              const isMatch =
                                normalizedQuery &&
                                skill.toLowerCase().includes(normalizedQuery);
                              return (
                                <span
                                  key={skill}
                                  className={`skill-pill ${
                                    isMatch ? "is-match" : ""
                                  }`}
                                >
                                  {skill}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}

              {displayedToolGroups.length > 0 && (
                <article
                  role="tabpanel"
                  className="section-card skill-category-card"
                  style={{ borderLeft: `4px solid ${TOOLING_TAB_COLOR}` }}
                >
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 pb-2 border-bottom">
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="skill-category-icon"
                        style={{
                          backgroundColor: `${TOOLING_TAB_COLOR}15`,
                          color: TOOLING_TAB_COLOR,
                        }}
                      >
                        <Wrench size={18} />
                      </span>
                      <h3 className="h5 fw-bold text-dark mb-0">
                        Core Languages &amp; Tooling Ecosystem
                      </h3>
                    </div>
                  </div>

                  <div className="skill-subgroups-grid">
                    {displayedToolGroups.map((group, index) => {
                      const GroupIcon = ICON_BY_NAME[group.icon] || Wrench;
                      const groupColor =
                        group.color ||
                        FALLBACK_COLORS[index % FALLBACK_COLORS.length];

                      return (
                        <div key={index} className="skill-subgroup-box">
                          <div className="skill-subgroup-header">
                            <span className="d-inline-flex align-items-center gap-2">
                              <GroupIcon
                                size={14}
                                style={{ color: groupColor }}
                              />
                              <span>{group.title}</span>
                            </span>
                          </div>
                          <div className="d-flex flex-wrap gap-2">
                            {group.tools.map((tool, toolIndex) => {
                              const isMatch =
                                normalizedQuery &&
                                (tool.name || "")
                                  .toLowerCase()
                                  .includes(normalizedQuery);
                              return (
                                <a
                                  key={toolIndex}
                                  href={tool.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={`tooling-chip ${
                                    isMatch ? "is-match" : ""
                                  }`}
                                >
                                  <span>{tool.name}</span>
                                  <ExternalLink
                                    size={12}
                                    className="tooling-link-icon"
                                  />
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </article>
              )}
            </div>
          ) : (
            <div className="section-card text-center py-4">
              <p className="text-muted mb-2 text-center">
                No matching skills or tools found.
              </p>
              <button
                type="button"
                className="btn btn-sm btn-outline-primary"
                onClick={() => setSearchQuery("")}
              >
                Back to domain tabs
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default HardSkills;
