export const projectsData = [
  {
    id: "ai-college-finder",
    title: "AI College Finder",
    featured: true,
    category: "Full-Stack Web App",
    categoryKey: "fullstack",
    status: "Completed",
    timeline: "2024 - 2025",
    oneLiner: "Intelligent spatial discovery platform for engineering colleges across Tamil Nadu with verified coordinates and cutoff analysis.",
    role: "Full-Stack Architect & Data Lead",
    teamSize: "Individual / Core Contributor",
    contribution: "Engineered responsive React interface, curated and verified 100+ institution geo-datasets, implemented multi-criteria radius and cutoff search, and integrated Supabase/PostgreSQL with saved student preference pipelines.",
    technologies: ["React", "JavaScript", "Supabase", "PostgreSQL", "Leaflet Maps API", "REST APIs", "CSS Modules"],
    accentColor: "#06b6d4",
    demoUrl: "https://github.com/balasubbramanian",
    githubUrl: "https://github.com/balasubbramanian/ai-college-finder",
    highlights: [
      "100+ verified engineering institutions with geocoded coordinates & Anna University counseling codes",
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
    id: "faculty-resource-platform",
    title: "Faculty Knowledge & Resource Platform",
    featured: true,
    category: "AI & Full-Stack",
    categoryKey: "ai",
    status: "Completed",
    timeline: "2024",
    oneLiner: "Cross-department academic repository with intelligent semantic search and PDF lecture syllabus matching.",
    role: "Full-Stack & Backend Integration Lead",
    teamSize: "Team Project (3 Members)",
    contribution: "Built the unified React/Next user experience, implemented FastAPI document ingestion pipelines with PyMuPDF, configured PostgreSQL vector similarity queries, and designed the permission-governed resource upload dashboard.",
    technologies: ["React", "FastAPI", "Python", "PostgreSQL", "pgvector", "PyMuPDF", "Docker"],
    accentColor: "#8b5cf6",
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
    id: "ocean-data-3d-visualizer",
    title: "Interactive 3D Ocean Data Visualization",
    featured: true,
    category: "3D Graphics & Data",
    categoryKey: "dataviz",
    status: "Completed",
    timeline: "2024",
    oneLiner: "Interactive WebGL 3D globe and volume explorer visualizing oceanographic temperature, salinity, and current vectors.",
    role: "Lead Graphics & Visualization Developer",
    teamSize: "Individual / Research Prototype",
    contribution: "Created interactive 3D WebGL scenes using Three.js, built dynamic depth layer slicing tools, mapped numerical ocean model scalar matrices to custom color ramps, and optimized rendering loops for smooth cross-device performance.",
    technologies: ["Three.js", "WebGL", "JavaScript (ES6+)", "Python", "HTML5 Canvas", "CSS3"],
    accentColor: "#38bdf8",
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
    id: "website-knowledge-chatbot",
    title: "AI Knowledge Chatbot",
    featured: false,
    category: "AI & Conversational",
    categoryKey: "ai",
    status: "Completed",
    timeline: "2024",
    oneLiner: "Context-aware conversational interface with live Markdown rendering, typing animations, and theme personalization.",
    role: "Frontend & Chat UI Developer",
    teamSize: "Individual",
    contribution: "Designed sleek dark/light dual-theme conversational UI, implemented token-by-token simulated streaming, Markdown code snippet highlighting, and clean message state persistence.",
    technologies: ["React", "Vite", "JavaScript", "Context API", "CSS Modules"],
    accentColor: "#10b981",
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
    oneLiner: "Bilingual (Tamil / English) digital crafting portal with interactive garment measurement calculators and visual stitch diagrams.",
    role: "Full-Stack Developer & UX Designer",
    teamSize: "Individual",
    contribution: "Architected complete bilingual state architecture, built interactive mathematical garment calculation modules, designed intuitive SVG stitch diagrams, and implemented offline lesson bookmarking.",
    technologies: ["React", "JavaScript", "SVG Animations", "CSS3", "LocalStorage API"],
    accentColor: "#f59e0b",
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
    oneLiner: "High-fidelity digital showcase celebrating traditional South Indian handloom sarees with weave classifications and artisan navigation.",
    role: "Frontend Developer & Digital Stylist",
    teamSize: "Individual",
    contribution: "Built responsive catalog grid with dual theme support, crafted authentic Tamil weave classification filters (Kanchi, Chettinad, Soft Silk), and embedded interactive artisan shop locator.",
    technologies: ["React", "Vanilla CSS", "Responsive Grid", "Intersection Observer"],
    accentColor: "#ec4899",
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
