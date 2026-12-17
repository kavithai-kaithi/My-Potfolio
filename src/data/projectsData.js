export const projectsData = [
  {
    id: "ai-college-finder",
    title: "AI College Finder",
    featured: true,
    category: "Full-Stack Web App",
    categoryKey: "fullstack",
    status: "Completed",
    timeline: "2024 - 2025",
    imageUrl: "/images/projects/ai-college-finder.jpg",
    oneLiner: "Spatial discovery platform for engineering colleges across Tamil Nadu with geocoded coordinates and Anna University counseling cutoff analysis.",
    role: "Individual / Core Contributor",
    teamSize: "Individual / Core Contributor",
    contribution: "Engineered responsive React interface, compiled and cleaned 100+ institution geo-datasets, implemented multi-criteria radius and cutoff search, and integrated Supabase/PostgreSQL with saved student preference pipelines.",
    technologies: ["React", "JavaScript", "Supabase", "PostgreSQL", "Leaflet Maps API", "REST APIs", "CSS Modules"],
    accentColor: "#D96846",
    demoUrl: "https://github.com/balasubbramanian",
    githubUrl: "https://github.com/balasubbramanian/ai-college-finder",
    highlights: [
      "100+ engineering institutions across Tamil Nadu with geocoded coordinates & Anna University counseling codes",
      "Interactive map exploration with real-time radius filtering and landmark-assisted routing",
      "Instant multi-criteria cutoff comparison across branches and seat categories",
      "Sub-100ms client-side search execution with responsive bookmarking"
    ],
    caseStudy: {
      overview: "During the Tamil Nadu Engineering Admissions (TNEA) counseling season, prospective students and parents are forced to sift through fragmented PDF brochures and unverified listings with inaccurate campus locations and opaque branch cutoff metrics.",
      problem: "Traditional admission portals provide static, tabular lists lacking spatial awareness, accurate distance computations, and historical cutoff comparisons—leading to misinformed college choices.",
      solution: "AI College Finder brings institutional discovery into an intuitive spatial web application. Students can set their cutoff range, desired engineering branch (AI&DS, CSE, ECE, Mech), and geographic radius to visualize eligible campuses on an interactive map with verified facility details and Google Place links.",
      architecture: [
        { layer: "Presentation", tech: "React 18 + Modular CSS", detail: "Responsive UI with zero layout shifts, dynamic map pin clustering, and debounced filter updates." },
        { layer: "Data Layer", tech: "Supabase + PostgreSQL", detail: "Normalized relational schema storing institutional profiles, accreditation ratings, and historical cutoffs." },
        { layer: "Spatial Service", tech: "Leaflet & Custom GeoJSON", detail: "Client-side Haversine distance computations and verified boundary coordinate projections." }
      ],
      keyChallenges: [
        {
          challenge: "Erroneous coordinates in rural college clusters across Southern Tamil Nadu.",
          resolution: "Conducted systematic ground-truth validation by cross-referencing AICTE/Anna University master registers with satellite imagery and landmark anchors to guarantee pin accuracy."
        },
        {
          challenge: "Laggy re-renders when filtering 100+ map markers simultaneously.",
          resolution: "Implemented marker clustering, coordinate quantization, and memoized spatial filter predicates to preserve fluid 60fps pan/zoom."
        }
      ],
      outcome: "Delivered a rock-solid, production-ready discovery tool that makes higher education options transparent, transparently organized, and effortless to navigate."
    }
  },
  {
    id: "ocean-data-3d-visualizer",
    title: "3D Indian Ocean Visualization Platform (SIH Prototype)",
    featured: true,
    has3DInteractive: true,
    category: "3D Graphics & Data",
    categoryKey: "dataviz",
    status: "Completed Prototype",
    timeline: "2024",
    imageUrl: "/images/projects/ocean-data-3d-visualizer.jpg",
    oneLiner: "Interactive WebGL 3D globe and volume explorer visualizing oceanographic temperature, salinity, and current vectors from numerical models.",
    role: "Individual / SIH Prototype Developer",
    teamSize: "Individual / SIH Prototype Developer",
    contribution: "Created interactive 3D WebGL scenes using Three.js, built dynamic depth-layer slicing tools (0m to 4000m), mapped numerical ocean model scalar matrices (NetCDF) to custom color ramps, and optimized rendering loops for smooth cross-device performance.",
    technologies: ["Three.js", "WebGL", "JavaScript (ES6+)", "Python", "NetCDF Parsing", "CSS3"],
    accentColor: "#D96846",
    demoUrl: "https://github.com/balasubbramanian",
    githubUrl: "https://github.com/balasubbramanian/ocean-data-3d-visualization",
    highlights: [
      "Interactive 3D planetary globe with real-time rotation, zoom, and latitude/longitude inspection",
      "Dynamic vertical depth slicing through ocean volume layers (0m to 4000m depth)",
      "Procedural vector particle simulation illustrating major global ocean currents",
      "Color gradient mapping for Sea Surface Temperature (SST) and Salinity scalar fields"
    ],
    caseStudy: {
      overview: "Oceanographic numerical simulations output massive 3D/4D matrix grids (NetCDF/HDF5) that traditionally require specialized desktop software like MATLAB or GIS suites, restricting rapid public and educational engagement.",
      problem: "Non-specialist researchers, policymakers, and students lack accessible, browser-native tools to intuitively understand how subsurface ocean layers interact with surface currents and climate variables.",
      solution: "Engineered a zero-install WebGL platform that loads pre-processed oceanographic matrices directly into GPU memory, allowing interactive inspection of sea surface temperatures, thermocline layers, and directional currents on an orbital 3D globe.",
      architecture: [
        { layer: "Rendering Engine", tech: "Three.js / WebGL Shaders", detail: "Custom spherical geometry with procedural fragment shaders for multi-attribute thermal color mapping." },
        { layer: "Simulation Layer", tech: "Particle Vector Field", detail: "Instanced particle system streaming directional velocities along oceanic gyres." },
        { layer: "User Controls", tech: "Custom HUD Controller", detail: "Depth slicing sliders, variable toggles (Temperature vs Salinity), and camera trajectory presets." }
      ],
      keyChallenges: [
        {
          challenge: "GPU memory throttling on budget laptops and mobile devices when rendering complex scalar grids.",
          resolution: "Engineered an adaptive Level of Detail (LOD) downsampling pipeline in Python that generates pyramidal grid resolutions loaded dynamically based on camera distance."
        },
        {
          challenge: "Preserving scientific fidelity while maintaining visual aesthetics.",
          resolution: "Calibrated scientific color maps (cividis and viridis-inspired scales) to prevent optical distortion of gradient transitions."
        }
      ],
      outcome: "Demonstrated advanced mastery of computer graphics and data structures, translating scientific data into a visually compelling, interactive digital experience."
    }
  },
  {
    id: "diabetic-retinopathy-screening",
    title: "Diabetic Retinopathy Screening Prototype",
    featured: true,
    category: "AI & Healthcare UI",
    categoryKey: "ai",
    status: "Prototype / Research Concept",
    timeline: "2024",
    imageUrl: "/images/projects/diabetic-retinopathy-screening.jpg",
    oneLiner: "Offline-oriented web interface prototype designed for automated diabetic retinopathy screening workflows and image triage in low-connectivity clinics.",
    role: "UI/UX & AI Pipeline Designer",
    teamSize: "Academic Research Prototype",
    contribution: "Designed offline-first web client architecture, conceptualized high-contrast fundus retinal image capture workflow, and structured classification inference pipeline with localized diagnostic score cards.",
    technologies: ["React", "Python", "TensorFlow / Keras", "OpenCV", "Offline Storage API", "CSS Modules"],
    accentColor: "#D96846",
    demoUrl: "https://github.com/balasubbramanian",
    githubUrl: "https://github.com/balasubbramanian/diabetic-retinopathy-screening",
    highlights: [
      "Offline-first client workflow designed specifically for rural primary health center environments",
      "Fundus photography quality checklist with automated glare and focus validation feedback",
      "Multi-stage severity rating concept (No DR, Mild, Moderate, Severe, Proliferative)",
      "Clear distinction: Designed as an exploratory screening prototype, not a certified clinical device"
    ],
    caseStudy: {
      overview: "Diabetic retinopathy is a leading cause of preventable blindness. In rural healthcare centers, patients face extended delays before receiving ophthalmological consultations due to remote clinic locations.",
      problem: "Screening solutions often require high-bandwidth cloud uploads of heavy retinal images and complex proprietary software, preventing real-time preliminary triage at point-of-care.",
      solution: "Conceptualized an offline-capable web application that guides community health workers through retinal fundus image capture, applies local contrast-enhancement filters, and provides a structured screening triage summary.",
      architecture: [
        { layer: "Frontend Triage UI", tech: "React SPA + Web Workers", detail: "Zero-latency patient queue, offline image cache via IndexedDB, and instant quality check indicators." },
        { layer: "Image Processing", tech: "Canvas API & OpenCV.js", detail: "Green-channel extraction, illumination normalization, and lesion area magnification." },
        { layer: "Inference Model Pipeline", tech: "MobileNet / DenseNet Prototype", detail: "Lightweight convolutional architecture trained on open retinal fundus datasets for screening prioritization." }
      ],
      keyChallenges: [
        {
          challenge: "Variable image illumination and poor focus in handheld fundus cameras.",
          resolution: "Formulated client-side image sharpness heuristics based on Laplacian variance to prompt the operator for immediate re-capture."
        },
        {
          challenge: "Ethical boundaries and diagnostic transparency.",
          resolution: "Implemented transparent confidence score cards with mandatory clinical disclaimers reminding users that the prototype serves solely as triage prioritization assistance."
        }
      ],
      outcome: "A thoughtfully engineered healthcare technology prototype illustrating compassionate UI design, offline system resilience, and responsible AI communication."
    }
  },
  {
    id: "faculty-resource-platform",
    title: "Faculty Knowledge & Resource Platform",
    featured: false,
    category: "AI & Full-Stack",
    categoryKey: "ai",
    status: "Completed",
    timeline: "2024",
    imageUrl: "/images/projects/faculty-resource-platform.jpg",
    oneLiner: "Cross-department academic repository with intelligent semantic search and PDF lecture syllabus matching.",
    role: "Full-Stack & Backend Integration Lead",
    teamSize: "Team Project (3 Members)",
    contribution: "Built the unified React/Next user experience, implemented FastAPI document ingestion pipelines with PyMuPDF, configured PostgreSQL vector similarity queries, and designed the permission-governed resource upload dashboard.",
    technologies: ["React", "FastAPI", "Python", "PostgreSQL", "pgvector", "PyMuPDF", "Docker"],
    accentColor: "#D96846",
    demoUrl: "https://github.com/balasubbramanian",
    githubUrl: "https://github.com/balasubbramanian/faculty-resource-platform",
    highlights: [
      "Semantic vector search over lecture notes, question banks, and research publications",
      "Automated PDF syllabus indexing and tag generation via PyMuPDF text extraction",
      "Departmental knowledge hub bridging interdisciplinary teaching materials",
      "Role-based access control with peer ratings and commentary threads"
    ],
    caseStudy: {
      overview: "Engineering institutions frequently suffer from academic silos. High-quality course material, lab manuals, and exam prep repositories produced in one department remain inaccessible to colleagues in adjacent engineering fields.",
      problem: "Keyword-based file searches fail when faculty describe concepts using differing terminology (e.g., 'Convolutional Neural Networks' vs 'Deep Learning Computer Vision Architectures').",
      solution: "Developed an intelligent resource repository utilizing dense vector embeddings. Uploaded PDFs are automatically parsed, chunked, and embedded into pgvector, allowing faculty to search by natural conceptual intent.",
      architecture: [
        { layer: "Frontend UI", tech: "React SPA", detail: "Drag-and-drop file upload zone, instant PDF preview modal, category tabs, and real-time search suggestions." },
        { layer: "API & Workers", tech: "FastAPI + Python", detail: "Asynchronous REST endpoints processing document uploads, metadata extraction, and vector pipeline triggers." },
        { layer: "Vector Database", tech: "PostgreSQL with pgvector", detail: "Stores document embeddings alongside relational author/department metadata for fast cosine similarity joins." }
      ],
      keyChallenges: [
        {
          challenge: "Heavy PDF parsing bottlenecking request timeouts on multi-page slide decks.",
          resolution: "Decoupled extraction into asynchronous background worker tasks with job IDs, returning instant optimistic upload receipts to the client."
        },
        {
          challenge: "Departmental access governance and unauthorized file edits.",
          resolution: "Engineered JWT-backed role permissions with immutable revision history for published academic assets."
        }
      ],
      outcome: "Successfully presented as an institutional innovation project, enabling instant cross-departmental material discovery with under 250ms vector query times."
    }
  },
  {
    id: "gemini-events-app",
    title: "Gemini-Powered Event Discovery & Planner",
    featured: false,
    category: "AI & Full-Stack",
    categoryKey: "ai",
    status: "Completed Prototype",
    timeline: "2024",
    imageUrl: "/images/projects/gemini-events-app.jpg",
    oneLiner: "Intelligent developer conference navigator that parses unstructured technical schedules using Google Gemini API to generate personalized learning agendas.",
    role: "Full-Stack & Gemini API Integration Lead",
    teamSize: "Individual / Hackathon Prototype",
    contribution: "Integrated Gemini 1.5 API with structured JSON output schema to parse unstructured event timetables, built interactive React timeline UI with conflict resolution, and configured client-side calendar export.",
    technologies: ["React", "Google Gemini API", "Node.js", "Express", "Vite", "JSON Schema"],
    accentColor: "#D96846",
    demoUrl: "https://github.com/balasubbramanian",
    githubUrl: "https://github.com/balasubbramanian/gemini-events-planner",
    highlights: [
      "Gemini-driven semantic session categorization by track, difficulty level, and engineering focus",
      "Automated personalized conflict-free itinerary synthesis matching developer goals",
      "One-click iCal & Google Calendar event sync format generation",
      "Strict JSON schema enforcement preventing hallucinated speakers or invalid session times"
    ],
    caseStudy: {
      overview: "Multi-track tech conferences and hackathons often publish sprawling, unformatted PDF or raw text schedules. Attendees frequently struggle to identify relevant sessions that align with their specific skill level without overlapping time slots.",
      problem: "Static schedule tables lack semantic understanding of topics and cannot automatically resolve overlapping multi-track workshop timings based on an attendee's custom profile.",
      solution: "Engineered an intelligent event planner utilizing Google Gemini API. The app parses unstructured speaker bios and track listings into structured schedule objects, analyzes attendee skill interests (e.g., 'Distributed Systems + React 18'), and computes an optimized, clash-free daily schedule.",
      architecture: [
        { layer: "Frontend Experience", tech: "React + Vite", detail: "Interactive timeline grid, session bookmarking, track filtering, and drag-and-drop itinerary reordering." },
        { layer: "AI Integration Gateway", tech: "Node.js + Google Gemini SDK", detail: "Structured prompt workflows utilizing system instructions and schema-guided JSON responses." },
        { layer: "Export Engine", tech: "iCalendar (.ics) Generator", detail: "Transforms synthesized agenda into universally importable calendar invites with reminder alerts." }
      ],
      keyChallenges: [
        {
          challenge: "AI hallucinations in session start/end timestamps when parsing non-standard schedule strings.",
          resolution: "Implemented rigorous zod / JSON Schema validation on Gemini responses paired with deterministic fallback regex anchors for verified schedule consistency."
        },
        {
          challenge: "Session conflict overlaps when an attendee selects two simultaneous high-priority workshops.",
          resolution: "Designed a lightweight interval scheduling algorithm in JavaScript that flags overlapping time slots and recommends priority or recorded alternatives."
        }
      ],
      outcome: "A functional, verified AI prototype demonstrating practical application of Large Language Models to solve everyday conference and hackathon attendee pain points."
    }
  },
  {
    id: "website-knowledge-chatbot",
    title: "AI Knowledge Chatbot",
    featured: false,
    category: "AI & Conversational",
    categoryKey: "ai",
    status: "Completed",
    timeline: "2024",
    imageUrl: "/images/projects/website-knowledge-chatbot.jpg",
    oneLiner: "Context-aware conversational interface with live Markdown rendering, typing animations, and theme personalization.",
    role: "Frontend & Chat UI Developer",
    teamSize: "Individual",
    contribution: "Designed sleek dual-theme conversational UI, implemented token-by-token simulated streaming, Markdown code snippet highlighting, and clean message state persistence.",
    technologies: ["React", "Vite", "JavaScript", "Context API", "CSS Modules"],
    accentColor: "#D96846",
    demoUrl: "https://github.com/balasubbramanian",
    githubUrl: "https://github.com/balasubbramanian/website-knowledge-chatbot",
    highlights: [
      "Fluid token-by-token streaming response simulation with responsive stop/restart controls",
      "Full Markdown syntax support including formatted tables, lists, and syntax-highlighted code",
      "Theme toggle supporting ultra-dark and daylight modes with seamless transitions",
      "Preset prompt chips for instantaneous knowledge base queries"
    ],
    caseStudy: {
      overview: "Modern web applications require responsive, delightful conversational assistants that present technical answers clearly rather than as raw unformatted strings.",
      problem: "Generic chat widgets are often clunky, lack proper code block syntax highlighting, and offer poor mobile experiences.",
      solution: "A lightweight, embeddable React conversational assistant featuring rich typography, smooth scrolling message anchors, and intuitive prompt accelerators.",
      architecture: [
        { layer: "State Engine", tech: "React Context & Reducers", detail: "Manages conversation trees, streaming buffers, and message timestamps." },
        { layer: "Typography & Parser", tech: "Custom Markdown Renderer", detail: "Safely parses fenced code blocks, inline code, links, and bold text." }
      ],
      keyChallenges: [
        {
          challenge: "Auto-scrolling jitter when new tokens arrive rapidly.",
          resolution: "Used ResizeObserver and smooth scroll anchoring that respects manual user scroll interrupts."
        }
      ],
      outcome: "A reusable, production-grade conversational component with zero external heavy dependencies."
    }
  },
  {
    id: "thaiyal-learning-app",
    title: "THAIYAL — Craft & Tailoring Learning Hub",
    featured: false,
    category: "EdTech & Bilingual",
    categoryKey: "fullstack",
    status: "Completed Prototype",
    timeline: "2024",
    imageUrl: "/images/projects/thaiyal-learning-app.jpg",
    oneLiner: "Bilingual (Tamil / English) digital crafting portal with interactive garment measurement calculators and visual stitch diagrams.",
    role: "Full-Stack Developer & UX Designer",
    teamSize: "Individual",
    contribution: "Architected complete bilingual state architecture, built interactive mathematical garment calculation modules, designed intuitive SVG stitch diagrams, and implemented offline lesson bookmarking.",
    technologies: ["React", "JavaScript", "SVG Animations", "CSS3", "LocalStorage API"],
    accentColor: "#D96846",
    demoUrl: "https://github.com/balasubbramanian",
    githubUrl: "https://github.com/balasubbramanian/thaiyal-learning-app",
    highlights: [
      "Complete Tamil & English bilingual switch across all instructional modules",
      "Dynamic garment measurement calculator generating proportional seam allowances",
      "Step-by-step visual stitch tutorials with animated SVG sewing paths",
      "Offline-ready lesson progression tracker using browser storage"
    ],
    caseStudy: {
      overview: "Traditional vocational tailoring skills in Tamil Nadu are historically passed through informal apprenticeships, creating barriers for self-taught rural learners.",
      problem: "Existing sewing tutorials are predominantly in English, lack proportional measurement calculators, and do not explain pattern drafting math visually.",
      solution: "Engineered THAIYAL ('தையல்'), a welcoming web application that bridges technical pattern math with culturally resonant Tamil instructional design.",
      architecture: [
        { layer: "Bilingual Engine", tech: "React i18n Dictionary", detail: "Instantaneous zero-reload language switching preserving user form inputs." },
        { layer: "Calculator Engine", tech: "JavaScript Math Engine", detail: "Computes shoulder slopes, armhole curves, and darts based on raw body measurements." }
      ],
      keyChallenges: [
        {
          challenge: "Accurately translating technical tailoring terms into natural colloquial Tamil.",
          resolution: "Collaborated with practicing local tailors to verify authentic terminology (e.g., 'தையல் இடைவெளி', 'கழுத்து இறக்கம்')."
        }
      ],
      outcome: "A community-focused digital product celebrating heritage vocational skills with modern web software."
    }
  },
  {
    id: "srinivasa-textile-showcase",
    title: "Srinivasa Textile Handloom Showcase",
    featured: false,
    category: "E-Commerce & Culture",
    categoryKey: "fullstack",
    status: "Completed Showcase",
    timeline: "2024",
    imageUrl: "/images/projects/srinivasa-textile-showcase.jpg",
    oneLiner: "High-fidelity digital showcase celebrating traditional South Indian handloom sarees with weave classifications and artisan navigation.",
    role: "Frontend Developer & Digital Stylist",
    teamSize: "Individual",
    contribution: "Built responsive catalog grid with dual theme support, crafted authentic Tamil weave classification filters (Kanchi, Chettinad, Soft Silk), and embedded interactive artisan shop locator.",
    technologies: ["React", "Vanilla CSS", "Responsive Grid", "Intersection Observer"],
    accentColor: "#D96846",
    demoUrl: "https://github.com/balasubbramanian",
    githubUrl: "https://github.com/balasubbramanian/srinivasa-textile-showcase",
    highlights: [
      "Traditional South Indian saree catalog categorized by authentic regional weave styles",
      "High-resolution fabric texture preview with zoom magnification on hover",
      "Integrated geolocation navigation to the Sundarapandiyam / Watrap artisan center",
      "Fast, fluid responsive card layouts optimized for mobile shoppers"
    ],
    caseStudy: {
      overview: "Regional textile weavers produce exquisite handloom sarees but lack dedicated modern web showcases that accurately reflect fabric textures and heritage craftsmanship.",
      problem: "Standard e-commerce platforms flatten artisanal handloom textiles into generic apparel categories without highlighting thread counts or cultural weave context.",
      solution: "Developed a bespoke digital catalog showcasing traditional weaves with high-fidelity texture previews, Tamil weave naming, and direct artisan inquiry links.",
      architecture: [
        { layer: "UI / Grid", tech: "CSS Grid & Flexbox", detail: "Fluid responsive catalog with smooth image lazy-loading via IntersectionObserver." },
        { layer: "Interaction", tech: "React State", detail: "Instant filtering by weave style, zari border type, and occasion palette." }
      ],
      keyChallenges: [
        {
          challenge: "Rendering high-resolution textile photography without degrading mobile page performance.",
          resolution: "Configured multi-tier responsive image resolutions with progressive blur-up placeholders."
        }
      ],
      outcome: "A culturally rich digital storefront connecting artisanal craft with digital audiences."
    }
  }
];
