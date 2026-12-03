import React from "react";

const renderInline = (text) => {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={idx} className="markdown-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary text-decoration-underline"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
};

const MarkdownRenderer = ({ content = "" }) => {
  const lines = content.split("\n");
  const elements = [];
  let listItems = [];

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${keyPrefix}`} className="markdown-list mb-3">
          {listItems}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trimEnd();

    if (line.startsWith("# ")) {
      flushList(index);
      elements.push(
        <h3 key={index} className="h4 fw-bold text-dark mt-2 mb-3">
          {renderInline(line.slice(2))}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      flushList(index);
      elements.push(
        <h4 key={index} className="h5 fw-semibold text-primary mt-3 mb-2">
          {renderInline(line.slice(3))}
        </h4>
      );
    } else if (line.startsWith("### ")) {
      flushList(index);
      elements.push(
        <h5 key={index} className="h6 fw-semibold text-dark mt-3 mb-2">
          {renderInline(line.slice(4))}
        </h5>
      );
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      listItems.push(
        <li key={index} className="mb-1">
          {renderInline(line.slice(2))}
        </li>
      );
    } else if (line.trim() === "") {
      flushList(index);
    } else {
      flushList(index);
      elements.push(
        <p key={index} className="mb-2 text-secondary markdown-paragraph">
          {renderInline(line)}
        </p>
      );
    }
  });

  flushList("end");

  return <div className="markdown-content">{elements}</div>;
};

export default MarkdownRenderer;
