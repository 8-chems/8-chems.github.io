import React, { useState } from "react";

/**
 * Computes total number of skills in a skill category (used internally for visual scaling).
 */
export const getCategorySkillCount = (cat) =>
  cat.groups.reduce((sum, group) => sum + group.skills.length, 0);

/**
 * Multi-axis Radar Chart comparing domain breadth across categories.
 */
export const DomainRadarChart = ({ categories, selectedId, onSelectCategory }) => {
  const width = 480;
  const height = 350;
  const cx = width / 2;
  const cy = height / 2;
  const maxRadius = 100;
  const levels = [0.25, 0.5, 0.75, 1];

  const counts = categories.map(getCategorySkillCount);
  const maxCount = Math.max(...counts, 1);

  const getPoint = (index, ratio, radius = maxRadius) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / categories.length;
    return {
      x: cx + Math.cos(angle) * radius * ratio,
      y: cy + Math.sin(angle) * radius * ratio,
      angle,
    };
  };

  const polygonPoints = categories
    .map((cat, idx) => {
      const ratio = Math.max(0.22, getCategorySkillCount(cat) / maxCount);
      const { x, y } = getPoint(idx, ratio);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="skill-chart-svg"
      role="img"
      aria-label={`Radar chart across ${categories.length} technical categories`}
    >
      {/* Concentric web polygons */}
      {levels.map((lvl) => {
        const ringPoints = categories
          .map((_, idx) => {
            const { x, y } = getPoint(idx, lvl);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(" ");
        return (
          <polygon
            key={lvl}
            points={ringPoints}
            fill={lvl === 1 ? "rgba(248, 250, 252, 0.8)" : "none"}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        );
      })}

      {/* Radial axes */}
      {categories.map((cat, idx) => {
        const outer = getPoint(idx, 1);
        return (
          <line
            key={cat.id}
            x1={cx}
            y1={cy}
            x2={outer.x}
            y2={outer.y}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        );
      })}

      {/* Filled coverage polygon */}
      <polygon
        points={polygonPoints}
        fill="rgba(37, 99, 235, 0.14)"
        stroke="#2563eb"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Interactive vertices & labels */}
      {categories.map((cat, idx) => {
        const ratio = Math.max(0.22, getCategorySkillCount(cat) / maxCount);
        const pt = getPoint(idx, ratio);
        const labelPt = getPoint(idx, 1, maxRadius + 24);
        const cos = Math.cos(labelPt.angle);
        const textAnchor =
          Math.abs(cos) < 0.25 ? "middle" : cos > 0 ? "start" : "end";
        const isSelected = selectedId === cat.id;

        return (
          <g
            key={cat.id}
            className="skill-chart-node"
            onClick={() => onSelectCategory(isSelected ? "all" : cat.id)}
            style={{ cursor: "pointer" }}
          >
            <circle
              cx={pt.x}
              cy={pt.y}
              r={isSelected ? 7.5 : 5.5}
              fill={cat.color}
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={labelPt.x}
              y={labelPt.y}
              textAnchor={textAnchor}
              dominantBaseline="middle"
              fontSize="11.5"
              fontWeight={isSelected ? "700" : "600"}
              fill={isSelected ? cat.color : "#334155"}
            >
              {cat.shortLabel}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Horizontal Bar Chart comparing relative domain coverage without numeric counts.
 */
export const CategoryBarChart = ({ categories, selectedId, onSelectCategory }) => {
  const sorted = [...categories].sort(
    (a, b) => getCategorySkillCount(b) - getCategorySkillCount(a)
  );
  const maxCount = Math.max(...sorted.map(getCategorySkillCount), 1);

  return (
    <div className="d-flex flex-column gap-2 justify-content-center h-100">
      {sorted.map((cat) => {
        const pct = Math.round((getCategorySkillCount(cat) / maxCount) * 100);
        const isSelected = selectedId === cat.id;

        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(isSelected ? "all" : cat.id)}
            className={`skill-bar-row ${isSelected ? "is-selected" : ""}`}
          >
            <div className="d-flex justify-content-between align-items-center mb-1 gap-2">
              <span className="small fw-semibold text-dark text-start d-inline-flex align-items-center gap-2">
                <span
                  className="skill-dot"
                  style={{ backgroundColor: cat.color }}
                  aria-hidden="true"
                />
                <span>{cat.category}</span>
              </span>
            </div>
            <div className="skill-bar-track">
              <div
                className="skill-bar-fill"
                style={{
                  width: `${pct}%`,
                  backgroundColor: cat.color,
                }}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
};

/**
 * Interactive Left-to-Right Hierarchical Skill Tree Graph (zero label clipping/overlap).
 * Connects Core -> Categories -> Sub-domains of the focused category.
 */
export const SkillTaxonomyTree = ({ categories, selectedId, onSelectCategory }) => {
  const [hoveredCatId, setHoveredCatId] = useState(null);

  const focusedCategory =
    categories.find((c) => c.id === hoveredCatId) ||
    categories.find((c) => c.id === selectedId) ||
    categories[0];

  const width = 840;
  const height = 400;
  const rootX = 88;
  const rootY = height / 2;
  const catX = 335;
  const groupX = 635;

  const catSpacing = (height - 72) / Math.max(categories.length - 1, 1);
  const groups = focusedCategory?.groups || [];
  const groupSpacing =
    groups.length > 1 ? (height - 96) / (groups.length - 1) : 0;

  return (
    <div className="skill-tree-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="skill-network-svg"
        role="img"
        aria-label="Interactive hierarchical skill tree graph connecting domains and sub-disciplines"
      >
        {/* Root -> Category curved edges */}
        {categories.map((cat, idx) => {
          const cy = 36 + idx * catSpacing;
          const isFocused = focusedCategory?.id === cat.id;

          return (
            <path
              key={`edge-root-${cat.id}`}
              d={`M ${rootX + 54} ${rootY} C ${rootX + 125} ${rootY}, ${
                catX - 135
              } ${cy}, ${catX - 96} ${cy}`}
              fill="none"
              stroke={cat.color}
              strokeWidth={isFocused ? 2.6 : 1.4}
              strokeOpacity={isFocused ? 0.9 : 0.28}
            />
          );
        })}

        {/* Focused Category -> Subgroup curved edges */}
        {focusedCategory &&
          groups.map((grp, gIdx) => {
            const catIdx = categories.findIndex(
              (c) => c.id === focusedCategory.id
            );
            const cy = 36 + catIdx * catSpacing;
            const gy =
              groups.length === 1 ? height / 2 : 48 + gIdx * groupSpacing;

            return (
              <path
                key={`edge-grp-${grp.name}`}
                d={`M ${catX + 96} ${cy} C ${catX + 165} ${cy}, ${
                  groupX - 155
                } ${gy}, ${groupX - 130} ${gy}`}
                fill="none"
                stroke={focusedCategory.color}
                strokeWidth="2"
                strokeOpacity="0.65"
              />
            );
          })}

        {/* Root Node */}
        <g
          onClick={() => onSelectCategory("all")}
          style={{ cursor: "pointer" }}
        >
          <rect
            x={rootX - 54}
            y={rootY - 26}
            width="108"
            height="52"
            rx="14"
            fill="#112f41"
            stroke="#e2e8f0"
            strokeWidth="2"
          />
          <text
            x={rootX}
            y={rootY + 1}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="12"
            fontWeight="700"
            fill="#ffffff"
          >
            DS &amp; ML Stack
          </text>
        </g>

        {/* Category Nodes */}
        {categories.map((cat, idx) => {
          const cy = 36 + idx * catSpacing;
          const isFocused = focusedCategory?.id === cat.id;
          const isSelected = selectedId === cat.id;

          return (
            <g
              key={cat.id}
              onMouseEnter={() => setHoveredCatId(cat.id)}
              onMouseLeave={() => setHoveredCatId(null)}
              onClick={() => onSelectCategory(isSelected ? "all" : cat.id)}
              style={{ cursor: "pointer" }}
            >
              <rect
                x={catX - 96}
                y={cy - 18}
                width="192"
                height="36"
                rx="10"
                fill={isFocused ? cat.color : "#ffffff"}
                stroke={cat.color}
                strokeWidth={isSelected ? 2.5 : 1.5}
              />
              <circle
                cx={catX - 76}
                cy={cy}
                r="4"
                fill={isFocused ? "#ffffff" : cat.color}
              />
              <text
                x={catX - 64}
                y={cy + 1}
                dominantBaseline="middle"
                fontSize="11.5"
                fontWeight="600"
                fill={isFocused ? "#ffffff" : "#1e293b"}
              >
                {cat.shortLabel}
              </text>
            </g>
          );
        })}

        {/* Subgroup Nodes */}
        {focusedCategory &&
          groups.map((grp, gIdx) => {
            const gy =
              groups.length === 1 ? height / 2 : 48 + gIdx * groupSpacing;

            return (
              <g key={grp.name}>
                <rect
                  x={groupX - 130}
                  y={gy - 22}
                  width="290"
                  height="44"
                  rx="10"
                  fill="#f8fafc"
                  stroke={focusedCategory.color}
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                />
                <circle
                  cx={groupX - 112}
                  cy={gy}
                  r="4.5"
                  fill={focusedCategory.color}
                />
                <text
                  x={groupX - 100}
                  y={gy - 4}
                  dominantBaseline="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#0f172a"
                >
                  {grp.name}
                </text>
                <text
                  x={groupX - 100}
                  y={gy + 11}
                  dominantBaseline="middle"
                  fontSize="9.5"
                  fill="#64748b"
                >
                  {grp.skills.slice(0, 3).join(", ")}
                  {grp.skills.length > 3 ? "…" : ""}
                </text>
              </g>
            );
          })}
      </svg>
    </div>
  );
};
