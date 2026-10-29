# Bala Subbramanian I — Personal Portfolio

> **Full-Stack Developer** | Building useful web experiences with creative engineering & data-driven precision.  
> **Degree:** B.Tech in Artificial Intelligence & Data Science, Ramco Institute of Technology (Class of 2025)  
> **Core Concept:** *"Ideas → Code → Impact"*

---

## 🌟 Overview

A modern, responsive, high-performance personal portfolio built for **Bala Subbramanian I**, engineered specifically to provide recruiters and engineering collaborators with clear, verifiable evidence of full-stack capabilities, system architecture decisions, and hackathon accomplishments.

### Key Highlights
- **Ideas → Code → Impact Architecture:** Interactive visual system illustrating the complete engineering lifecycle from problem ideation to production deployment.
- **Deep Project Case Studies:** In-depth technical case studies with system architecture layers, engineering hurdles, and verified personal contributions.
- **Interactive Developer CLI Terminal:** In-browser terminal drawer (`bala@interactive:~$`) supporting commands (`about`, `projects`, `skills`, `hackathons`, `poetry`, `contact`, `clear`). Keyboard shortcut: `Ctrl + ~`.
- **Verified Skills Matrix:** Grouped competencies across Frontend, Backend, Databases, and Tools with interactive highlighting of projects demonstrating each skill.
- **Hackathons & Technical Leadership:** Structured timeline covering 5 competitive hackathons (including Smart India Hackathon and State Innovation Hackathon) plus lead student organizing experience for RIT TechFest.
- **Beyond the Code (Words & Ideas):** Original Tamil poetry with bilingual English translation toggle, connecting structural poetic cadence to clean software architecture.
- **Recruiter-Ready Toolkit:** Built-in verified resume viewer with print & PDF download, client-side contact dispatch, and instant email copy with confetti feedback.
- **Dual Theme Support:** Sleek dark charcoal/cyan mode (default) and clean high-contrast light mode.

---

## 🛠️ Technology Stack

- **Frontend:** React 18, JSX, Modern Vanilla CSS Design System with CSS Variables
- **Icons & Visuals:** Custom SVGs, Lucide React
- **Animations & Delight:** CSS Transitions, Keyframe Animations, Canvas Confetti
- **Build Tool:** Vite 5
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
│   │   ├── Navbar/          # Responsive navigation & quick action triggers
│   │   ├── ProjectCard/     # Recruiter-focused project cards with contribution highlights
│   │   ├── CaseStudyModal/  # Full-screen architectural deep dives
│   │   ├── InteractiveTerminal/ # Interactive CLI terminal drawer
│   │   ├── ResumeModal/     # Printable/downloadable verified resume modal
│   │   ├── Footer/          # Clean footer with navigation & verified channels
│   │   └── Icons.jsx        # Standard SVG brand icons (GitHub, LinkedIn)
│   ├── sections/
│   │   ├── Hero/            # Hero headline & live system architecture pipeline
│   │   ├── About/           # Narrative, core values, and verified education
│   │   ├── Projects/        # Filterable project showcase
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
├── vite.config.js           # Vite build configuration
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
Navigate to `http://localhost:5173` in your browser.

### Building for Production
```bash
npm run build
```
Production assets will be output to the `dist/` directory.

---

## 📄 License & Attribution
Designed and built by **Bala Subbramanian I** (2026).
