import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import App from "./App";
import CardImage from "./components/common/CardImage";

jest.mock("pdfjs-dist", () => ({
  GlobalWorkerOptions: { workerSrc: "" },
  getDocument: jest.fn(() => ({
    promise: Promise.resolve({
      numPages: 1,
      getPage: jest.fn(() =>
        Promise.resolve({
          getViewport: () => ({ width: 600, height: 800 }),
          render: () => ({ promise: Promise.resolve() }),
        })
      ),
    }),
  })),
}));

const MOCK_PROJECTS = [
  {
    title: "Image Analyzer",
    institute: "GitHub",
    year: "2025",
    description: "Image analysis tool using machine learning.",
    detailedDescription: "# Image Analyzer\n- **Language**: Vue",
    category: "GitHub",
    type: "Development",
    status: "Done",
    tags: ["Vue", "ML"],
    link: "https://github.com/8-chems/ImageAnalyzer",
  },
];

const MOCK_SKILLS = [
  {
    id: "probabilistic-statistical-modelling",
    category: "Probabilistic & Statistical Modelling",
    shortLabel: "Proba & Stats",
    icon: "sigma",
    color: "#2563eb",
    groups: [
      {
        name: "Inference & Experimentation",
        skills: ["Hypothesis Testing", "A/B Testing"],
      },
    ],
  },
  {
    id: "machine-learning-models",
    category: "Machine Learning & Models",
    shortLabel: "ML & Models",
    icon: "cpu",
    color: "#7c3aed",
    groups: [
      {
        name: "Deep Learning Models",
        skills: ["PyTorch", "State Space Models (Mamba / SSM)"],
      },
    ],
  },
  {
    id: "cloud-infrastructure",
    category: "Cloud & Infrastructure",
    shortLabel: "Cloud & Infra",
    icon: "cloud",
    color: "#d97706",
    groups: [
      {
        name: "GCP & Cloud Services",
        skills: ["Google Cloud Platform (GCP)", "BigQuery"],
      },
    ],
  },
];

const MOCK_HARDSKILLS = [
  {
    title: "Programming Languages",
    tools: [{ name: "Python", url: "https://python.org", level: 9 }],
  },
];

const MOCK_RESEARCH_INTERESTS = [
  {
    id: "llms_knowledge_graphs",
    title: "Neuro-Symbolic AI: LLMs & Knowledge Graphs",
    shortTitle: "LLMs & Knowledge Graphs",
    badge: "Primary R&D Focus",
    icon: "share",
    color: "#4f46e5",
    summary: "Grounding LLMs with semantic Knowledge Graphs.",
    topics: ["Temporal Knowledge Graph Grounding: Verifying factual claims in LLM outputs."],
    applications: ["Factual Claim Auditing"],
    methods: ["Temporal RDF Graphs", "SPARQL"],
  },
  {
    id: "recommender_systems",
    title: "Recommender Systems & Behavioral Personalization",
    shortTitle: "Recommender Systems",
    badge: "PhD & Applied R&D",
    icon: "sparkles",
    color: "#2563eb",
    summary: "Multi-objective retrieval and sequential ranking.",
    topics: ["Sequential Modeling: Transformer4Rec and SASRec."],
    applications: ["E-Commerce Discovery"],
    methods: ["Two-Tower Retrieval"],
  },
];

beforeEach(() => {
  window.scrollTo = jest.fn();
  window.location.hash = "";
  global.fetch = jest.fn((url) => {
    const target = String(url);
    if (target.includes("projects.json")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(MOCK_PROJECTS),
      });
    }
    if (target.includes("hardskills.json")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(MOCK_HARDSKILLS),
      });
    }
    if (target.includes("skills.json")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(MOCK_SKILLS),
      });
    }
    if (target.includes("research_interests.json")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(MOCK_RESEARCH_INTERESTS),
      });
    }
    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve({}),
    });
  });
});

afterEach(() => {
  jest.resetAllMocks();
});

test("renders portfolio header and navigation", async () => {
  render(<App />);
  await waitFor(() => {
    expect(screen.getByText(/Chemseddine Berbague/i)).toBeInTheDocument();
  });
  expect(screen.getByRole("link", { name: "Projects" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "CV" })).toBeInTheDocument();
});

test("Projects section renders images without Unsplash URLs", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: "Projects" }));

  const previewImg = await screen.findByAltText("Image Analyzer preview");
  expect(previewImg).toHaveAttribute("src");
  expect(previewImg.getAttribute("src")).toContain("https://picsum.photos/seed/");
  expect(previewImg.getAttribute("src")).not.toContain("source.unsplash.com");
});

test("CV section points to Chemseddine_Berbague_Portfolio.pdf", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: "CV" }));

  await waitFor(() => {
    const downloadLink = screen.getByRole("link", { name: /Download PDF/i });
    expect(downloadLink).toHaveAttribute(
      "href",
      "https://raw.githubusercontent.com/8-chems/myportfolio-src/main/cv/Chemseddine_Berbague_Portfolio.pdf"
    );
  });

  const cvSection = document.getElementById("page-11");
  const githubLink = within(cvSection).getByRole("link", { name: /GitHub/i });
  expect(githubLink).toHaveAttribute(
    "href",
    "https://github.com/8-chems/myportfolio-src/blob/main/cv/Chemseddine_Berbague_Portfolio.pdf"
  );
});

test("CardImage uses picsum fallback and falls back cleanly to graphic cover on error", () => {
  render(<CardImage title="ML Classifier" category="GitHub" tags={["Python", "ML"]} alt="ML preview" />);
  const img = screen.getByAltText("ML preview");
  expect(img.getAttribute("src")).toContain("https://picsum.photos/seed/");
  expect(img.getAttribute("src")).not.toContain("source.unsplash.com");

  fireEvent.error(img);
  expect(screen.queryByAltText("ML preview")).not.toBeInTheDocument();
  expect(screen.getByText("ML Classifier")).toBeInTheDocument();
});

test("Skills section loads remote skills JSON, uses domain tabs, and switches graph views", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: "Skills" }));

  // Default tab shows only the first domain panel
  expect(
    await screen.findByRole("heading", { name: "Probabilistic & Statistical Modelling" })
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "Cloud & Infrastructure" })
  ).not.toBeInTheDocument();

  // Clicking another tab switches the active panel
  fireEvent.click(screen.getByRole("tab", { name: "ML & Models" }));
  expect(
    screen.getByRole("heading", { name: "Machine Learning & Models" })
  ).toBeInTheDocument();
  expect(screen.getByText("State Space Models (Mamba / SSM)")).toBeInTheDocument();

  // Clicking Tools & Languages tab renders Core Languages & Tooling Ecosystem without 1-10 scale
  const toolsTab = await screen.findByRole("tab", { name: /Tools & Languages/i });
  fireEvent.click(toolsTab);
  expect(
    screen.getByRole("heading", { name: "Core Languages & Tooling Ecosystem" })
  ).toBeInTheDocument();
  expect(screen.queryByText(/\/10/)).not.toBeInTheDocument();

  // Search works across all tabs
  fireEvent.change(
    screen.getByPlaceholderText(/Search any skill or tool across all tabs/i),
    { target: { value: "Google Cloud Platform" } }
  );
  expect(
    screen.getByRole("heading", { name: "Cloud & Infrastructure" })
  ).toBeInTheDocument();
  expect(screen.getByText("Google Cloud Platform (GCP)")).toBeInTheDocument();

  // Switch between Radar & Bars and Skill Tree
  expect(
    screen.getByRole("img", { name: /Radar chart across/i })
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /Skill Tree/i }));
  expect(
    screen.getByRole("img", { name: /Interactive hierarchical skill tree graph/i })
  ).toBeInTheDocument();
});

test("Research Interest section renders remote R&D pillars and supports All tab", async () => {
  render(<App />);
  fireEvent.click(screen.getByRole("link", { name: "Research Interest" }));

  expect(
    await screen.findByRole("heading", {
      name: "Neuro-Symbolic AI: LLMs & Knowledge Graphs",
    })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("tab", { name: "All" }));
  expect(
    screen.getByRole("heading", {
      name: "Recommender Systems & Behavioral Personalization",
    })
  ).toBeInTheDocument();
});
