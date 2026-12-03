import React, { useEffect, useMemo, useState } from "react";
import { Calendar, Search } from "lucide-react";
import CardImage from "../common/CardImage";
import DetailModal from "../common/DetailModal";
import MarkdownRenderer from "../common/MarkdownRenderer";

const NewsSection = () => {
  const [newsItems, setNewsItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeNews, setActiveNews] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/news.json")
      .then((res) => res.json())
      .then((data) => setNewsItems(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Error loading news.json", err))
      .finally(() => setLoading(false));
  }, []);

  const toggleSort = (field) => {
    if (field === sortField) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const filteredNews = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return [...newsItems]
      .filter(
        (item) =>
          !query ||
          (item.title || "").toLowerCase().includes(query) ||
          (item.category || "").toLowerCase().includes(query) ||
          (item.description || "").toLowerCase().includes(query) ||
          (item.date || "").toLowerCase().includes(query) ||
          item.tags?.some((tag) => tag.toLowerCase().includes(query))
      )
      .sort((a, b) => {
        const aVal = (a[sortField] || "").toLowerCase();
        const bVal = (b[sortField] || "").toLowerCase();
        return sortOrder === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      });
  }, [newsItems, searchQuery, sortField, sortOrder]);

  return (
    <section className="page active section-container" id="page-8">
      <div className="section-header text-center mb-4">
        <h2 className="section-title">Professional News &amp; Updates</h2>
        <p className="section-subtitle mb-0">
          Highlights, talks, milestones, and announcements.
        </p>
      </div>

      {/* Search and Sort */}
      <div className="portfolio-toolbar card border-0 shadow-sm mb-4">
        <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center">
          <div className="input-group input-group-sm flex-grow-1" style={{ minWidth: "220px" }}>
            <span className="input-group-text bg-white text-muted">
              <Search size={15} />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search news by title, category, or tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="btn-group btn-group-sm">
            <button
              type="button"
              className={`btn btn-outline-primary ${sortField === "date" ? "active" : ""}`}
              onClick={() => toggleSort("date")}
            >
              Date {sortField === "date" && (sortOrder === "asc" ? "↑" : "↓")}
            </button>
            <button
              type="button"
              className={`btn btn-outline-primary ${sortField === "title" ? "active" : ""}`}
              onClick={() => toggleSort("title")}
            >
              Title {sortField === "title" && (sortOrder === "asc" ? "↑" : "↓")}
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner mx-auto mb-3" />
          <p className="text-muted text-center">Loading news...</p>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 g-4">
          {filteredNews.length > 0 ? (
            filteredNews.map((news, index) => (
              <div key={`${news.title}-${index}`} className="col">
                <article
                  className="card portfolio-card h-100 border-0 shadow-sm"
                  onClick={() => setActiveNews(news)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveNews(news);
                    }
                  }}
                >
                  <CardImage
                    src={news.image}
                    alt={`${news.title} preview`}
                    tags={news.tags}
                    title={news.title}
                    category={news.category}
                  />
                  <div className="card-body d-flex flex-column p-4">
                    <h3 className="h5 fw-bold text-dark mb-2 portfolio-card-title">{news.title}</h3>
                    <div className="d-flex align-items-center gap-2 text-muted small mb-3">
                      <Calendar size={14} />
                      <span>{news.date}</span>
                    </div>
                    <p className="text-muted small mb-3 portfolio-card-desc">{news.description}</p>
                    <div className="mt-auto d-flex flex-wrap gap-1">
                      {news.tags?.map((tag, i) => (
                        <span key={i} className="portfolio-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <p className="text-muted fs-5 text-center">No news found.</p>
            </div>
          )}
        </div>
      )}

      <DetailModal
        isOpen={Boolean(activeNews)}
        onClose={() => setActiveNews(null)}
        title={activeNews?.title}
        subtitle={activeNews ? `${activeNews.date} • ${activeNews.category}` : ""}
      >
        {activeNews && <MarkdownRenderer content={activeNews.markdown || activeNews.description} />}
      </DetailModal>
    </section>
  );
};

export default NewsSection;
