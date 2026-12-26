import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, RotateCcw, Search } from "lucide-react";
import CardImage from "../common/CardImage";
import DetailModal from "../common/DetailModal";
import MarkdownRenderer from "../common/MarkdownRenderer";

const ITEMS_PER_PAGE = 12;

const TYPE_BADGE_CLASS = {
  Development: "badge-soft-indigo",
  "Research Collaboration": "badge-soft-emerald",
  "Data Science": "badge-soft-blue",
};

const STATUS_BADGE_CLASS = {
  Ongoing: "badge-soft-blue",
  Offered: "badge-soft-emerald",
  Done: "badge-soft-amber",
  Completed: "badge-soft-cyan",
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);

  const fetchProjects = () => {
    setLoading(true);
    setError(null);
    fetch("https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/projects.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setProjects(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Failed to load project data:", err);
        setError("Unable to load projects right now. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))],
    [projects]
  );
  const types = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.type).filter(Boolean))],
    [projects]
  );
  const statuses = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.status).filter(Boolean))],
    [projects]
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = filterCategory === "All" || project.category === filterCategory;
      const matchesType = filterType === "All" || project.type === filterType;
      const matchesStatus = filterStatus === "All" || project.status === filterStatus;
      const matchesSearch =
        !query ||
        (project.title || "").toLowerCase().includes(query) ||
        (project.institute || "").toLowerCase().includes(query) ||
        String(project.year || "").toLowerCase().includes(query) ||
        (project.description || "").toLowerCase().includes(query) ||
        (project.tags || []).some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesType && matchesStatus && matchesSearch;
    });
  }, [projects, filterCategory, filterType, filterStatus, searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filterCategory, filterType, filterStatus, searchQuery]);

  const [featured, setFeatured] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/featured_projects.json")
      .then((res) => res.json())
      .then((data) => setFeatured(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Failed to load featured projects:", err));
  }, []);

  const featuredProjects = featured
    .map((title) => projects.find((p) => p.title === title))
    .filter(Boolean);
  const isFiltering =
    [filterCategory, filterType, filterStatus].some((v) => v !== "All") || searchQuery.trim() !== "";
  const showFeatured = !showAll && !isFiltering && featuredProjects.length > 0;
  const visibleProjects = showFeatured ? featuredProjects : filteredProjects;

  const totalPages = Math.max(1, Math.ceil(visibleProjects.length / ITEMS_PER_PAGE));
  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return visibleProjects.slice(start, start + ITEMS_PER_PAGE);
  }, [visibleProjects, currentPage]);

  const hasActiveFilters =
    filterCategory !== "All" ||
    filterType !== "All" ||
    filterStatus !== "All" ||
    searchQuery.trim() !== "";

  const resetFilters = () => {
    setFilterCategory("All");
    setFilterType("All");
    setFilterStatus("All");
    setSearchQuery("");
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="page active section-container" id="page-7">
      <div className="section-header text-center mb-4">
        <h2 className="section-title">Projects Portfolio</h2>
        <p className="section-subtitle mb-0">
          Explore research collaborations, open-source repositories, and data science notebooks.
        </p>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="portfolio-toolbar card border-0 shadow-sm mb-4">
        <div className="row g-3">
          <div className="col-md-4">
            <label htmlFor="projectCategory" className="form-label small fw-semibold text-muted">
              Category
            </label>
            <select
              id="projectCategory"
              className="form-select form-select-sm"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-4">
            <label htmlFor="projectType" className="form-label small fw-semibold text-muted">
              Project Type
            </label>
            <select
              id="projectType"
              className="form-select form-select-sm"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-4">
            <label htmlFor="projectStatus" className="form-label small fw-semibold text-muted">
              Status
            </label>
            <select
              id="projectStatus"
              className="form-select form-select-sm"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              {statuses.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="col-12">
            <label htmlFor="searchQuery" className="form-label small fw-semibold text-muted">
              Search
            </label>
            <div className="input-group input-group-sm">
              <span className="input-group-text bg-white text-muted">
                <Search size={15} />
              </span>
              <input
                id="searchQuery"
                type="text"
                className="form-control"
                placeholder="Filter by keyword, year, institute, or technology tag..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 pt-2 border-top small text-muted gap-2">
          <span>
            Showing <strong>{paginatedProjects.length}</strong> of{" "}
            <strong>{visibleProjects.length}</strong> {showFeatured ? "selected" : "matching"} projects
            {projects.length !== visibleProjects.length ? ` (${projects.length} total)` : ""}
          </span>
          {featuredProjects.length > 0 && !isFiltering && (
            <button
              type="button"
              className="btn btn-sm btn-outline-primary"
              onClick={() => {
                setShowAll((v) => !v);
                setCurrentPage(1);
              }}
            >
              {showAll ? "Show selected only" : "Show all projects"}
            </button>
          )}
          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
              onClick={resetFilters}
            >
              <RotateCcw size={13} />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Loading & Error */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner mx-auto mb-3" />
          <p className="text-muted text-center">Loading projects...</p>
        </div>
      )}

      {!loading && error && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center">
          <span>{error}</span>
          <button type="button" className="btn btn-sm btn-outline-danger" onClick={fetchProjects}>
            Retry
          </button>
        </div>
      )}

      {/* Project Cards */}
      {!loading && !error && (
        <>
          <div className="row row-cols-1 row-cols-md-2 g-4">
            {paginatedProjects.length > 0 ? (
              paginatedProjects.map((project, index) => (
                <div key={`${project.title}-${index}`} className="col">
                  <article
                    className="card portfolio-card h-100 border-0 shadow-sm"
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                  >
                    <CardImage
                      src={project.image}
                      alt={`${project.title} preview`}
                      tags={project.tags}
                      title={project.title}
                      category={project.category}
                      type={project.type}
                    />
                    <div className="card-body d-flex flex-column p-4">
                      <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                        <h3 className="h5 fw-bold text-dark mb-0 portfolio-card-title">
                          {project.title}
                        </h3>
                        {project.year && project.year !== "N/A" && (
                          <span className="badge bg-light text-dark border flex-shrink-0">
                            {project.year}
                          </span>
                        )}
                      </div>

                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {project.type && (
                          <span className={`portfolio-badge ${TYPE_BADGE_CLASS[project.type] || "badge-soft-slate"}`}>
                            {project.type}
                          </span>
                        )}
                        {project.status && (
                          <span className={`portfolio-badge ${STATUS_BADGE_CLASS[project.status] || "badge-soft-slate"}`}>
                            {project.status}
                          </span>
                        )}
                      </div>

                      <p className="text-muted small mb-3 portfolio-card-desc">
                        {project.description}
                      </p>

                      <div className="mt-auto">
                        {project.tags?.length > 0 && (
                          <div className="d-flex flex-wrap gap-1 mb-3">
                            {project.tags.map((tag, i) => (
                              <span key={i} className="portfolio-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="d-flex justify-content-between align-items-center pt-2 border-top small">
                          <span className="text-muted fw-medium">{project.institute}</span>
                          {project.link && (
                            <a
                              href={project.link}
                              onClick={(e) => e.stopPropagation()}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary fw-semibold d-inline-flex align-items-center gap-1"
                            >
                              <span>View</span>
                              <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <p className="text-muted fs-5 text-center">No projects found matching your criteria.</p>
                {hasActiveFilters && (
                  <button type="button" className="btn btn-outline-primary btn-sm" onClick={resetFilters}>
                    Show all projects
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav aria-label="Projects pagination" className="d-flex justify-content-center align-items-center gap-2 mt-4 pt-2">
              <button
                type="button"
                className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <ChevronLeft size={15} />
                <span>Previous</span>
              </button>

              <span className="small text-muted px-2">
                Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
              </span>

              <button
                type="button"
                className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
              >
                <span>Next</span>
                <ChevronRight size={15} />
              </button>
            </nav>
          )}
        </>
      )}

      {/* Project Details Modal */}
      <DetailModal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
        subtitle={
          selectedProject
            ? `${selectedProject.institute || ""} • ${selectedProject.category || ""} ${
                selectedProject.year && selectedProject.year !== "N/A"
                  ? `• ${selectedProject.year}`
                  : ""
              }`
            : ""
        }
        link={selectedProject?.link}
        linkLabel="Open Repository / Notebook"
      >
        {selectedProject && (
          <MarkdownRenderer
            content={selectedProject.detailedDescription || selectedProject.description || ""}
          />
        )}
      </DetailModal>
    </section>
  );
};

export default Projects;
