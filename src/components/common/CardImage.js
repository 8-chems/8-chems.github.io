import React, { useEffect, useMemo, useState } from "react";
import { Code2, Database, FlaskConical, FolderGit2, GraduationCap, Newspaper } from "lucide-react";

const CATEGORY_THEMES = {
  GitHub: {
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #2563eb 100%)",
    accent: "#93c5fd",
    Icon: FolderGit2,
  },
  Kaggle: {
    gradient: "linear-gradient(135deg, #082f49 0%, #0369a1 55%, #06b6d4 100%)",
    accent: "#67e8f9",
    Icon: Database,
  },
  Supervision: {
    gradient: "linear-gradient(135deg, #064e3b 0%, #047857 55%, #10b981 100%)",
    accent: "#6ee7b7",
    Icon: GraduationCap,
  },
  "Research Collaboration": {
    gradient: "linear-gradient(135deg, #312e81 0%, #4338ca 55%, #6366f1 100%)",
    accent: "#c7d2fe",
    Icon: FlaskConical,
  },
  AI: {
    gradient: "linear-gradient(135deg, #3b0764 0%, #6d28d9 55%, #8b5cf6 100%)",
    accent: "#ddd6fe",
    Icon: Code2,
  },
  Cybersecurity: {
    gradient: "linear-gradient(135deg, #450a0a 0%, #b91c1c 55%, #ef4444 100%)",
    accent: "#fecaca",
    Icon: Code2,
  },
  default: {
    gradient: "linear-gradient(135deg, #112f41 0%, #1e4e68 55%, #2b6cb0 100%)",
    accent: "#bfdbfe",
    Icon: Newspaper,
  },
};

const createSeed = (title, category, tags) => {
  const raw = [title, category, ...tags.slice(0, 2)]
    .filter(Boolean)
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return raw || "portfolio-project";
};

const CardImage = ({
  src,
  alt,
  tags = [],
  title = "",
  category = "",
  type = "",
  height = 175,
}) => {
  const theme =
    CATEGORY_THEMES[category] ||
    CATEGORY_THEMES[type] ||
    CATEGORY_THEMES.default;
  const ThemeIcon = theme.Icon;

  const fallbackUrl = useMemo(() => {
    const seed = createSeed(title, category || type, tags);
    return `https://picsum.photos/seed/${encodeURIComponent(seed)}/800/400`;
  }, [title, category, type, tags]);

  const [step, setStep] = useState(src ? 0 : 1);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setStep(src ? 0 : 1);
    setLoaded(false);
  }, [src, fallbackUrl]);

  const currentSrc = step === 0 ? src : step === 1 ? fallbackUrl : null;

  const handleError = () => {
    setLoaded(false);
    setStep((prev) => (prev < 2 ? prev + 1 : 2));
  };

  return (
    <div
      className="card-image-wrapper"
      style={{
        height: `${height}px`,
        background: theme.gradient,
      }}
    >
      {/* Subtle geometric pattern fallback & loading backdrop */}
      <div className="card-image-fallback" aria-hidden="true">
        <svg
          className="card-image-pattern"
          viewBox="0 0 400 180"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id={`grid-${createSeed(title, category, tags)}`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect
            width="400"
            height="180"
            fill={`url(#grid-${createSeed(title, category, tags)})`}
          />
          <circle cx="340" cy="35" r="70" fill="rgba(255,255,255,0.06)" />
          <circle cx="60" cy="155" r="55" fill="rgba(255,255,255,0.05)" />
        </svg>
        <div className="card-image-fallback-content">
          <ThemeIcon size={34} color={theme.accent} strokeWidth={1.75} />
          {title && (
            <span className="card-image-fallback-title">{title}</span>
          )}
        </div>
      </div>

      {currentSrc && (
        <img
          src={currentSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`card-image-img ${loaded ? "is-loaded" : ""}`}
        />
      )}

      {category && (
        <span className="card-image-category-pill">{category}</span>
      )}
    </div>
  );
};

export default CardImage;
