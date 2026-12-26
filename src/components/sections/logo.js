import React from "react";

const LOGO_BARS = [
  { char: "8", height: 14, color: "#38bdf8" },
  { char: "-", height: 8, color: "#60a5fa" },
  { char: "C", height: 20, color: "#34d399" },
  { char: "H", height: 16, color: "#2dd4bf" },
  { char: "E", height: 22, color: "#818cf8" },
  { char: "M", height: 18, color: "#38bdf8" },
  { char: "S", height: 12, color: "#22d3ee" },
];

const Logo = () => {
  return (
    <div className="brand-logo" aria-label="8-CHEMS">
      {LOGO_BARS.map(({ char, height, color }, index) => (
        <div key={index} className="brand-bar-container">
          <div
            className="brand-bar"
            style={{
              height: `${height}px`,
              backgroundColor: color,
            }}
          />
          <span className="brand-logo-letter">{char}</span>
        </div>
      ))}
    </div>
  );
};

export default Logo;
