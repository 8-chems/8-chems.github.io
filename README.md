# Portfolio — Chemseddine Berbague

Personal academic and developer portfolio built with React, Bootstrap 5, Lucide icons, and PDF.js. Content (biography, projects, publications, skills, experiences, news, and CV PDF) is dynamically loaded from [`8-chems/myportfolio-src`](https://github.com/8-chems/myportfolio-src).

## Features

- **Responsive Two-Column Layout**: Fixed profile sidebar on desktop with social links and location badge, adapting to a stacked layout on tablet and mobile viewports.
- **Section Navigation with Hash Routing**: Supports direct URL hashes (`#biography`, `#education`, `#research-interest`, `#experiences`, `#research-work`, `#skills`, `#projects`, `#news`, `#cv`, `#contact`).
- **Projects Portfolio**: Filter by category, project type, or status; search by keyword/year/institute/tag; paginate results; inspect full markdown details in a modal; and render project previews via `CardImage` with deterministic image loading and SVG/gradient fallbacks.
- **News & Updates**: Searchable, sortable announcements with image previews and markdown modal view.
- **Skills & Visual Analytics**: Fetches [`skills.json`](https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/skills.json) and [`hardskills.json`](https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/hardskills.json) from `8-chems/myportfolio-src`, rendered with tabbed domains (`Tools & Languages` included), Domain Radar, Breakdown Bars, and Hierarchical Skill Tree Graph.
- **Research & Development**: Fetches [`research_interests.json`](https://raw.githubusercontent.com/8-chems/myportfolio-src/main/data/research_interests.json) from `8-chems/myportfolio-src` in a lightweight tabbed layout supporting both R&D pillars (such as **LLMs & Knowledge Graphs**) and legacy topic lists.
- **Built-in CV PDF Viewer**: Renders [`Chemseddine_Berbague_Portfolio.pdf`](https://github.com/8-chems/myportfolio-src/blob/main/cv/Chemseddine_Berbague_Portfolio.pdf) directly in the browser using `pdfjs-dist` with pagination, zoom controls, GitHub source link, and direct PDF download.
- **Contact Form**: Integrated with Formspree alongside direct academic and social links.

## Project Structure

```text
├── public/
│   ├── images/                  # Profile, banner, and icon assets
│   ├── index.html               # HTML template and fonts
│   └── pdf.worker.min.mjs       # PDF.js worker served locally
├── src/
│   ├── components/
│   │   ├── common/              # Shared CardImage, DetailModal, MarkdownRenderer
│   │   ├── sections/            # Biography, Education, Research, Skills, Projects, News, CV
│   │   ├── ContactSection.js
│   │   ├── Footer.js
│   │   ├── Header.js
│   │   └── NavBar.js
│   ├── css/                     # Modular stylesheets (base, layout, components, responsive, contact, logo)
│   ├── App.js                   # Main application shell & hash section routing
│   ├── App.test.js              # Unit & component tests
│   └── index.js
└── .github/workflows/prod.yml   # GitHub Actions build & deploy to gh-pages
```

## Getting Started Locally

### Prerequisites

- Node.js 18+ (CI uses Node.js 20)
- npm

### Installation & Run

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser to inspect the app locally.

### Available Scripts

- `npm start` — Starts the development server at `http://localhost:3000`.
- `npm test` — Runs the Jest / React Testing Library test suite (`CI=true npm test -- --watchAll=false` for a single non-interactive run).
- `npm run build` — Creates an optimized production build in `build/`.
- `npm run copy-assets` — Copies `pdf.worker.min.mjs` from `node_modules/pdfjs-dist/build/` into `public/` (note: `public/pdf.worker.min.mjs` is already tracked in the repository).

## Deployment

Pushes to the `develop` branch trigger [`.github/workflows/prod.yml`](.github/workflows/prod.yml), which installs dependencies, runs `npm run build`, and deploys `./build` to the `gh-pages` branch.
