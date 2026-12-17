# Bala Subbramanian I — Personal Portfolio

> **Full-Stack Developer** | Building useful web experiences with creative thinking.  
> **Degree:** B.Tech in Artificial Intelligence & Data Science, Ramco Institute of Technology (Class of 2025)  
> **Core Concept:** *"Ideas → Code → Experiences → Impact"*

---

## 🌟 Overview

A premium, futuristic, and interactive 3D personal portfolio engineered for **Bala Subbramanian I**, specifically tailored to provide recruiters, technical interviewers, and collaborators with verifiable proof of full-stack engineering ability, interactive 3D WebGL implementations, system architecture rigor, and leadership experience.

### Key Highlights
- **Signature 3D & Portrait Hero Scene:** Interactive 3D space scene featuring a glowing digital core, orbital rings, starfield particle system, and 5 interactive orbiting nodes alongside a prominent portrait showcase with 3D cursor tilt effect.
- **Interactive 3D Indian Ocean Visualizer Globe:** Full WebGL 3D globe visualization of the Indian Ocean basin with real-time temperature, salinity, and current vector particle fields with dynamic vertical depth slicing (0m to 4000m).
- **8 Detailed Project Case Studies:** In-depth technical case studies with system architecture layers, engineering hurdles, verified individual contributions, and demo/repo links:
  1. *AI College Finder* (Full-Stack + Spatial Leaflet + Supabase)
  2. *Interactive 3D Ocean Data Visualization* (Three.js WebGL 3D Volume Explorer)
  3. *Diabetic Retinopathy Screening & Referral Assistant* (AI & Clinical Workflow Assistant)
  4. *Faculty Knowledge & Resource Platform* (React + FastAPI + pgvector)
  5. *AI Knowledge Chatbot* (Token Streaming + Markdown Renderer)
  6. *THAIYAL — Craft & Tailoring Learning Hub* (Bilingual EdTech + Pattern Math)
  7. *Gemini-Powered Event Discovery & Planner* (Google Gemini 1.5 API + Schedule Optimizer)
  8. *Srinivasa Textile Handloom Showcase* (Responsive Artisan Showcase)
- **Verified Skills Matrix:** Categorized competencies across Frontend, Backend, Databases, AI/Intelligent APIs, and Tools with interactive project cross-referencing on click.
- **Hackathons & Technical Leadership:** Structured timeline covering 5 competitive hackathons (including Smart India Hackathon and State Innovation Hackathon) plus lead student organizing experience for RIT TechFest (150+ student developers).
- **Beyond the Code (Words & Ideas):** Original Tamil poetry (*சொல்லும் செயலும்*) with bilingual English translation toggle, connecting structural poetic cadence to clean software architecture.
- **Recruiter-Ready Toolkit:** Built-in verified resume viewer with portrait photo, print & PDF download, client-side contact dispatch, and instant email copy with confetti feedback.
- **Dual Theme Support:** Editorial terracotta & charcoal dark mode (default) and clean high-contrast light mode.

---

## 🛠️ Technology Stack

- **Frontend:** React 18, JSX, Modern Vanilla CSS Design System with CSS Variables
- **3D Graphics & WebGL:** Three.js, WebGL Shaders, Particle Vector Systems
- **Icons & Visuals:** Custom SVGs, Lucide React
- **Animations & Delight:** CSS Transitions, Keyframe Animations, Canvas Confetti
- **Build Tool:** Vite 5 with manual chunking for Three.js optimization
- **Data Architecture:** Modular structured JavaScript data models (`src/data/`)

---

## 📂 Project Structure

```text
Potfolio/
├── public/
│   ├── favicon.svg          # Custom SVG Brand Icon
│   └── ...
├── src/
│   ├── components/
│   │   ├── Hero3D/          # Three.js Signature 3D Universe & Node Inspector
│   │   ├── Ocean3D/         # Interactive 3D WebGL Ocean Globe Viewer
│   │   ├── Navbar/          # Responsive navigation & quick action triggers
│   │   ├── ProjectCard/     # Recruiter-focused project cards with contribution highlights
│   │   ├── CaseStudyModal/  # Full-screen architectural deep dives
│   │   ├── ResumeModal/     # Printable/downloadable verified resume modal with photo
│   │   ├── Footer/          # Clean footer with navigation & verified channels
│   │   └── Icons.jsx        # Standard SVG brand icons (GitHub, LinkedIn)
│   ├── sections/
│   │   ├── Hero/            # Hero headline & 3D Universe / Architecture pipeline
│   │   ├── About/           # Narrative, core values, and verified education
│   │   ├── Projects/        # Filterable project showcase (7 projects)
│   │   ├── Skills/          # Grouped skills matrix with project cross-referencing
│   │   ├── Hackathons/      # 5 Hackathons and tech community involvement
│   │   ├── BeyondCode/      # Tamil poetry with bilingual toggle
│   │   └── Contact/         # Interactive message form and direct outreach
│   ├── data/
│   │   ├── profileData.js   # Verified bio, education, and poetry
│   │   ├── projectsData.js  # Project inventory with full case study models
│   │   ├── skillsData.js    # Grouped capabilities and usage cross-references
│   │   └── hackathonsData.js# Hackathon history and community notes
│   ├── styles/
│   │   ├── variables.css    # Color tokens, typography, and spacing scales
│   │   └── main.css         # Reset, layout grids, buttons, and animations
│   ├── App.jsx              # Main app shell & global modal states
│   └── main.jsx             # React DOM root entry
├── index.html               # Semantic HTML5 with SEO meta tags & Google fonts
├── vite.config.js           # Vite build configuration with chunk optimization
├── package.json             # Dependencies and scripts
└── README.md                # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ or v20+)
- npm (v9+)

### Installation
```bash
# Clone the repository
git clone https://github.com/balasubbramanian/portfolio.git
cd portfolio

# Install dependencies
npm install
```

### Running Locally
```bash
npm run dev
```
Navigate to `http://localhost:3000` in your browser.

### Building for Production
```bash
npm run build
```
Optimized static build output is placed in `dist/`.
npm run build
```
Production assets will be output to the `dist/` directory.

---

## 📄 License & Attribution
Designed and built by **Bala Subbramanian I** (2026).
