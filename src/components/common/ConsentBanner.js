import React, { useEffect, useRef, useState } from "react";

const GA_ID = "G-XXXXXXXXXX"; // your Google Analytics measurement ID
const KEY = "analytics-consent";
const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182;

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Date.now() - saved.at < SIX_MONTHS ? saved.value : null;
  } catch {
    return null;
  }
}

function loadAnalytics() {
  window[`ga-disable-${GA_ID}`] = false;
  if (document.getElementById("ga-script")) return;
  const script = document.createElement("script");
  script.id = "ga-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  // Cookies last 13 months, without being extended on each visit.
  window.gtag("config", GA_ID, { cookie_expires: 60 * 60 * 24 * 390, cookie_update: false });
}

function stopAnalytics() {
  window[`ga-disable-${GA_ID}`] = true;
  // Remove any Google Analytics cookies already set.
  const host = window.location.hostname;
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) return;
    ["", `; domain=${host}`, `; domain=.${host}`].forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    });
  });
}

export default function ConsentBanner() {
  const [choice, setChoice] = useState(readChoice);
  const [isOpen, setIsOpen] = useState(choice === null);

  const bannerRef = useRef(null);

  // Add space under the page while the banner is open, so the footer stays reachable.
  useEffect(() => {
    const banner = bannerRef.current;
    if (!isOpen || !banner) return undefined;
    const update = () => {
      document.body.style.paddingBottom = `${banner.offsetHeight}px`;
    };
    update();
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
      document.body.style.paddingBottom = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (choice === "accepted") loadAnalytics();
    if (choice === "refused") stopAnalytics();
  }, [choice]);

  const decide = (value) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ value, at: Date.now() }));
    } catch {
      // Storage is blocked: the choice lasts for this visit only.
    }
    setChoice(value);
    setIsOpen(false);
  };

  const h = React.createElement;

  if (!isOpen) {
    return h(
      "button",
      {
        type: "button",
        className: "btn btn-sm btn-link d-block mx-auto",
        onClick: () => setIsOpen(true),
      },
      "Cookie settings"
    );
  }

  const choiceButton = (value, label) =>
    h(
      "button",
      { type: "button", className: "btn btn-outline-light", onClick: () => decide(value) },
      label
    );

  return h(
    "div",
    {
      ref: bannerRef,
      className: "position-fixed bottom-0 start-0 end-0 bg-dark text-white p-3 shadow",
      style: { zIndex: 1080 },
      role: "dialog",
      "aria-label": "Cookie consent",
    },
    h(
      "div",
      { className: "container d-flex flex-column flex-md-row align-items-md-center gap-3" },
      h(
        "p",
        { className: "mb-0 flex-grow-1" },
        "This site uses Google Analytics cookies to measure visits. They are set only if you accept."
      ),
      h(
        "div",
        { className: "d-flex gap-2" },
        choiceButton("refused", "Refuse"),
        choiceButton("accepted", "Accept")
      )
    )
  );
}