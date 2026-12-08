export const COMPANY = {
  name: 'NAROLA INFOTECH',
  tagline: "Building Tomorrow's Technology, Today.",
  email: 'hello@narolainfotech.com',
  salesEmail: 'solutions@narolainfotech.com',
  phone: '+1 (415) 890-4320',
  indiaPhone: '+91 261 280 0400',
  headquarters: '548 Market St, Suite 41200, San Francisco, CA 94104',
  engineeringHub: 'Infotech Tower, Ring Road, Surat, Gujarat 395002',
  founded: '2005',
  stats: [
    { value: '19+', label: 'Years of Engineering' },
    { value: '1,400+', label: 'Enterprise Releases' },
    { value: '350+', label: 'Systems Architects' },
    { value: '99.98%', label: 'Production Uptime' },
  ],
};

export const TECH_ECOSYSTEM_ROW_1 = [
  { name: 'React 19', category: 'Frontend', badge: 'UI' },
  { name: 'Next.js', category: 'Fullstack', badge: 'NX' },
  { name: 'TypeScript', category: 'Language', badge: 'TS' },
  { name: 'Three.js / WebGL', category: '3D Spatial', badge: '3D' },
  { name: 'Node.js', category: 'Runtime', badge: 'JS' },
  { name: 'Python', category: 'AI & Data', badge: 'PY' },
  { name: 'Go (Golang)', category: 'Systems', badge: 'GO' },
  { name: 'Rust', category: 'Edge Core', badge: 'RS' },
];

export const TECH_ECOSYSTEM_ROW_2 = [
  { name: 'Amazon Web Services', category: 'Cloud', badge: 'AWS' },
  { name: 'Google Cloud', category: 'Cloud AI', badge: 'GCP' },
  { name: 'Microsoft Azure', category: 'Enterprise', badge: 'AZ' },
  { name: 'Kubernetes', category: 'Orchestration', badge: 'K8S' },
  { name: 'PyTorch', category: 'Deep Learning', badge: 'PT' },
  { name: 'PostgreSQL', category: 'Database', badge: 'PG' },
  { name: 'GraphQL', category: 'API Mesh', badge: 'GQL' },
  { name: 'Terraform', category: 'IaC', badge: 'TF' },
];

export const SERVICES = [
  {
    slug: 'ai-machine-learning',
    title: 'AI & Autonomous Systems',
    shortDesc: 'Custom LLMs, multi-agent workflows, predictive analytics, and computer vision built for enterprise scale.',
    heroTag: 'INTELLIGENCE ENGINEERING',
    iconName: 'BrainCircuit',
    accent: 'from-[#087CF0] to-[#168BFF]',
    metrics: [
      { value: '4.2x', label: 'Faster Decision Velocity' },
      { value: '98.4%', label: 'Model Retrieval Accuracy' },
      { value: '60%', label: 'Manual Ops Automated' },
    ],
    overview:
      'We architect production-grade artificial intelligence that moves far beyond chat prototypes. From domain-tuned RAG pipelines and autonomous agent orchestration to real-time computer vision, our AI systems integrate securely with your proprietary data lakes.',
    capabilities: [
      'Private LLM Fine-Tuning & RAG Knowledge Graphs',
      'Autonomous Multi-Agent Enterprise Workflows',
      'Predictive Demand & Risk Forecasting Models',
      'Real-Time Computer Vision & Edge Inference',
      'MLOps Pipelines, Guardrails & Evaluation Harnesses',
      'Conversational Voice & Multimodal Interfaces',
    ],
    deliverables: [
      'Model Architecture & Data Governance Blueprint',
      'Vector Indexing & Hybrid Semantic Retrieval Engine',
      'Automated Evaluation & Hallucination Guardrail Suite',
      'Scalable GPU Inference APIs with Observability',
    ],
    stack: ['Python', 'PyTorch', 'LangGraph', 'OpenAI / Gemini APIs', 'Pinecone', 'Ray', 'FastAPI'],
    faqs: [
      {
        q: 'How do you keep proprietary enterprise data secure?',
        a: 'We deploy models within your isolated VPC or private cloud tenant with zero third-party training retention, role-based access control, and PII redaction layers.',
      },
      {
        q: 'Can you integrate AI agents into legacy ERPs?',
        a: 'Yes. We wrap legacy systems with typed API adapters and event queues so agents trigger verified actions safely with human-in-the-loop checkpoints.',
      },
    ],
  },
  {
    slug: 'custom-software-engineering',
    title: 'Custom Software Engineering',
    shortDesc: 'Mission-critical SaaS platforms, distributed microservices, and resilient enterprise applications.',
    heroTag: 'CORE SYSTEMS',
    iconName: 'Code2',
    accent: 'from-[#061B3A] to-[#087CF0]',
    metrics: [
      { value: '10M+', label: 'Daily Active Requests' },
      { value: '<35ms', label: 'Median API Latency' },
      { value: '99.99%', label: 'SLA Availability' },
    ],
    overview:
      'Every market leader eventually outgrows off-the-shelf tooling. Narola Infotech designs and engineers bespoke software ecosystems tailored to your exact domain logic, security posture, and long-term scale.',
    capabilities: [
      'Multi-Tenant SaaS Product Architecture',
      'Event-Driven Microservices & Distributed Systems',
      'Legacy Monolith Modernization & Strangler Migrations',
      'High-Throughput Payment & Ledger Backends',
      'API Ecosystems (GraphQL, gRPC, REST)',
      'Automated CI/CD & Zero-Downtime Releases',
    ],
    deliverables: [
      'Domain-Driven Technical Architecture Specification',
      'Production Codebase with >85% Automated Test Coverage',
      'OpenAPI / GraphQL Schemas & Developer Portals',
      'Runbooks, Load Benchmarks & SRE Dashboards',
    ],
    stack: ['TypeScript', 'Go', 'Node.js', 'React', 'PostgreSQL', 'Kafka', 'Redis'],
    faqs: [
      {
        q: 'How do you handle legacy system migration without downtime?',
        a: 'We apply the Strangler Fig pattern with dual-write shadow traffic verification, shifting modules incrementally while preserving live business continuity.',
      },
      {
        q: 'Do we retain full IP ownership?',
        a: '100% of source code, architectural documentation, CI pipelines, and trained artifacts belong exclusively to your organization.',
      },
    ],
  },
  {
    slug: 'cloud-devops-architecture',
    title: 'Cloud & DevOps Architecture',
    shortDesc: 'Multi-region Kubernetes clusters, Infrastructure-as-Code, FinOps optimization, and automated resilience.',
    heroTag: 'CLOUD INFRASTRUCTURE',
    iconName: 'CloudCog',
    accent: 'from-[#087CF0] to-[#3AA0FF]',
    metrics: [
      { value: '42%', label: 'Avg Cloud Spend Saved' },
      { value: '15x', label: 'Deployment Frequency' },
      { value: '<90s', label: 'Automated Rollback' },
    ],
    overview:
      'Modern digital products demand infrastructure that heals itself, scales elastically under global spikes, and optimizes cloud spend automatically. We turn infrastructure into versioned, auditable software.',
    capabilities: [
      'AWS, Azure & Google Cloud Landing Zones',
      'Kubernetes (EKS / GKE) & Service Mesh Engineering',
      'Terraform & Pulumi Infrastructure-as-Code',
      'GitOps Continuous Delivery with ArgoCD',
      'OpenTelemetry Observability & Chaos Testing',
      'Cloud FinOps & GPU Cluster Cost Optimization',
    ],
    deliverables: [
      'Modular Terraform IaC Repositories',
      'Multi-AZ Disaster Recovery & Backup Automation',
      'Grafana, Prometheus & Distributed Tracing Stack',
      'SOC2-Aligned Cloud Security Baseline',
    ],
    stack: ['AWS', 'GCP', 'Kubernetes', 'Terraform', 'Docker', 'ArgoCD', 'Prometheus'],
    faqs: [
      {
        q: 'Can you audit and optimize our existing AWS/GCP bill?',
        a: 'Yes, our 2-week Cloud FinOps sprint typically uncovers 28–45% savings via right-sizing, spot orchestration, and storage lifecycle policies.',
      },
      {
        q: 'Do you support hybrid and sovereign cloud requirements?',
        a: 'We architect compliant topologies across AWS Outposts, Azure Stack, and European/APAC data-residency regions.',
      },
    ],
  },
  {
    slug: 'web-mobile-platforms',
    title: 'Web & Mobile Platforms',
    shortDesc: 'Ultra-responsive web applications and native-grade iOS/Android experiences engineered for engagement.',
    heroTag: 'DIGITAL PRODUCTS',
    iconName: 'Smartphone',
    accent: 'from-[#168BFF] to-[#087CF0]',
    metrics: [
      { value: '99', label: 'Lighthouse Performance' },
      { value: '4.9★', label: 'Avg App Store Rating' },
      { value: '3.1x', label: 'Conversion Lift' },
    ],
    overview:
      'We build consumer and B2B digital products that feel instantaneous. Combining edge-rendered web architectures with fluid cross-platform and native mobile apps, we craft experiences users genuinely love returning to.',
    capabilities: [
      'Next.js & React Edge-Rendered Web Apps',
      'React Native & Flutter Cross-Platform Mobile',
      'Native Swift (iOS) & Kotlin (Android) Engineering',
      'Offline-First Sync & Real-Time WebSockets',
      'Headless Commerce & Sub-Second Storefronts',
      'WCAG 2.2 AA Accessibility & Localization',
    ],
    deliverables: [
      'Cross-Device Responsive Web & Mobile Binaries',
      'Shared Component Library & Design Tokens',
      'App Store & Play Store Release Pipeline',
      'Real User Monitoring & Crash Analytics',
    ],
    stack: ['React 19', 'Next.js', 'React Native', 'Flutter', 'Swift', 'Kotlin', 'Tailwind CSS'],
    faqs: [
      {
        q: 'Should we choose React Native, Flutter, or Native?',
        a: 'We evaluate your hardware integrations, animation complexity, and team roadmap during Discovery—recommending cross-platform for speed or native for heavy AR/audio/BLE workloads.',
      },
      {
        q: 'How do you ensure web SEO and Core Web Vitals?',
        a: 'We enforce server/edge rendering, strict bundle budgets, semantic markup, and automated Lighthouse CI checks on every pull request.',
      },
    ],
  },
  {
    slug: 'ui-ux-3d-experiences',
    title: 'UI/UX & 3D Interactive Web',
    shortDesc: 'Award-caliber design systems, WebGL/Three.js spatial interfaces, and motion-driven brand flagships.',
    heroTag: 'EXPERIENCE DESIGN',
    iconName: 'Layers',
    accent: 'from-[#087CF0] to-[#74C0FF]',
    metrics: [
      { value: '+185%', label: 'Session Engagement' },
      { value: '60fps', label: 'Spatial WebGL Target' },
      { value: '100%', label: 'Tokenized Design System' },
    ],
    overview:
      'Interface quality defines brand trust within milliseconds. Our creative directors and 3D WebGL engineers collaborate seamlessly to create living design systems, spatial product configurators, and unforgettable digital flagships.',
    capabilities: [
      'Interactive 3D WebGL & Three.js Product Experiences',
      'Enterprise Design Systems & Figma Token Pipelines',
      'UX Research, Journey Mapping & Usability Testing',
      'Micro-Interaction & Choreographed Motion Design',
      'Interactive Data Visualization & Control Rooms',
      'Spatial Computing & Digital Twin Interfaces',
    ],
    deliverables: [
      'Interactive High-Fidelity Figma Prototypes',
      'Tokenized UI Kit Synced Directly to Code',
      'Optimized GLTF/Shader 3D Web Modules',
      'Motion Guidelines & Accessibility Audit',
    ],
    stack: ['Figma', 'Three.js', 'React Three Fiber', 'GLSL Shaders', 'Framer Motion', 'GSAP'],
    faqs: [
      {
        q: 'Will 3D WebGL slow down mobile visitors?',
        a: 'Never. We engineer adaptive LOD geometry, compressed textures, GPU instancing, and device-tier fallbacks so mobile devices remain fast and battery-friendly.',
      },
      {
        q: 'Can you redesign an existing complex B2B dashboard?',
        a: 'Yes—reimagining dense enterprise workflows into intuitive, low-friction interfaces is one of our highest-ROI engagements.',
      },
    ],
  },
  {
    slug: 'cybersecurity-qa-engineering',
    title: 'Cybersecurity & Quality Engineering',
    shortDesc: 'Zero-trust architecture, automated penetration validation, compliance readiness, and full-spectrum QA.',
    heroTag: 'TRUST & ASSURANCE',
    iconName: 'ShieldCheck',
    accent: 'from-[#061B3A] to-[#168BFF]',
    metrics: [
      { value: '0', label: 'Critical Breaches' },
      { value: '94%', label: 'E2E Regression Automated' },
      { value: 'SOC2', label: 'ISO 27001 & HIPAA Ready' },
    ],
    overview:
      'Security and quality cannot be bolted on before launch. We embed automated security scanning, threat modeling, and continuous end-to-end verification into every commit from day one.',
    capabilities: [
      'Zero-Trust Identity & IAM Architecture',
      'OWASP Application Security & Threat Modeling',
      'Playwright / Cypress Automated E2E Test Suites',
      'Performance, Stress & Load Simulation (k6)',
      'HIPAA, GDPR, PCI-DSS & SOC2 Technical Controls',
      'Continuous SAST / DAST & Dependency Governance',
    ],
    deliverables: [
      'Security Posture & Threat Matrix Report',
      'Automated E2E & API Regression Suite',
      'k6 Load & Failover Benchmark Certification',
      'Compliance Evidence & Audit Remediation Log',
    ],
    stack: ['Playwright', 'k6', 'Snyk', 'OAuth 2.1 / OIDC', 'HashiCorp Vault', 'Cloudflare'],
    faqs: [
      {
        q: 'Can your QA team embed alongside our internal developers?',
        a: 'Yes, our SDETs and security engineers join your daily standups, PR reviews, and CI pipelines to accelerate safe release velocity.',
      },
      {
        q: 'Do you conduct pre-launch load stress testing?',
        a: 'Every major release undergoes simulated peak traffic spikes (up to 10x projected concurrency) before production cutover.',
      },
    ],
  },
];

export const INDUSTRIES = [
  {
    id: 'fintech',
    name: 'FinTech & Digital Banking',
    summary: 'Real-time payment rails, fraud intelligence, wealth platforms, and PCI-DSS compliant core ledgers.',
    stats: '$4.8B+ annual volume processed across client platforms',
    solutions: ['Instant Payment Gateways', 'AI Fraud Scoring', 'Wealth & Portfolio Dashboards', 'KYC/AML Automation'],
    tag: 'FINTECH',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & MedTech',
    summary: 'HIPAA-compliant telehealth ecosystems, HL7/FHIR interoperability, and AI-assisted clinical diagnostics.',
    stats: '2.3M+ patient consultations powered securely',
    solutions: ['Telemedicine Platforms', 'EHR / FHIR Integration', 'Clinical AI Triage', 'Remote Patient Telemetry'],
    tag: 'MEDTECH',
  },
  {
    id: 'saas',
    name: 'Enterprise SaaS & B2B Cloud',
    summary: 'High-retention multi-tenant platforms, usage-based billing engines, and real-time collaborative workspaces.',
    stats: '99.98% uptime across global enterprise tenants',
    solutions: ['Multi-Tenant Core', 'SSO & RBAC Governance', 'Real-Time Analytics', 'AI Copilot Integration'],
    tag: 'SAAS',
  },
  {
    id: 'ecommerce',
    name: 'Retail & Headless Commerce',
    summary: 'Composable storefronts, 3D product configurators, omnichannel inventory sync, and personalized search.',
    stats: '+44% average checkout conversion uplift',
    solutions: ['Headless Storefronts', '3D WebGL Configurators', 'Vector Search & Recs', 'Omnichannel ERP Sync'],
    tag: 'COMMERCE',
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    summary: 'IoT fleet telemetry, predictive route optimization, warehouse digital twins, and customs automation.',
    stats: '27% reduction in fleet idle & fuel expenditure',
    solutions: ['Live Fleet Digital Twins', 'Predictive ETA Engines', 'WMS Automation', 'Cold-Chain IoT Alerts'],
    tag: 'LOGISTICS',
  },
  {
    id: 'edtech',
    name: 'EdTech & Workforce Learning',
    summary: 'Adaptive AI tutoring platforms, interactive virtual labs, credential verification, and LMS ecosystems.',
    stats: '850K+ active learners across global campuses',
    solutions: ['Adaptive AI Tutors', 'Live Cohort Classrooms', 'Skill Assessment Engines', 'SCORM / LTI Compliance'],
    tag: 'EDTECH',
  },
  {
    id: 'proptech',
    name: 'Real Estate & PropTech',
    summary: '3D spatial property tours, smart building BMS integrations, automated leasing workflows, and valuation AI.',
    stats: '3.4x faster lease & closing cycles',
    solutions: ['3D Spatial Property Tours', 'Smart Building Telemetry', 'Tenant Super-Apps', 'Automated Valuation'],
    tag: 'PROPTECH',
  },
  {
    id: 'cleantech',
    name: 'CleanTech & Smart Energy',
    summary: 'EV charging network orchestration, grid load forecasting, and ESG carbon accounting dashboards.',
    stats: '120K+ connected energy & EV edge assets',
    solutions: ['EV OCPP Fleet Control', 'Grid Demand AI', 'Carbon Ledger SaaS', 'Solar Telemetry Portals'],
    tag: 'ENERGY',
  },
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'nova-ledger',
    title: 'NovaLedger Global Treasury',
    client: 'NovaPay Financial Group',
    category: 'FinTech & AI',
    year: '2026',
    impact: '$1.9B processed with 18ms median settlement latency',
    summary:
      'Re-engineered a multi-currency institutional treasury platform with real-time FX liquidity routing and ML anomaly defense.',
    tags: ['Go', 'React 19', 'Kafka', 'Kubernetes'],
    caseStudySlug: 'novaledger-global-treasury',
    gradient: 'from-[#061B3A] via-[#0B3574] to-[#087CF0]',
  },
  {
    id: 'aether-med',
    title: 'AetherMed Clinical AI Suite',
    client: 'Aether Health Systems',
    category: 'Healthcare',
    year: '2026',
    impact: '64% reduction in clinician charting time across 42 clinics',
    summary:
      'HIPAA-compliant clinical copilot and FHIR patient telemetry workspace uniting voice transcription with structured EHR sync.',
    tags: ['Python', 'PyTorch', 'Next.js', 'AWS'],
    caseStudySlug: 'aethermed-clinical-ai',
    gradient: 'from-[#04152E] via-[#0854A8] to-[#168BFF]',
  },
  {
    id: 'velox-twin',
    title: 'Velox 3D Port Digital Twin',
    client: 'Velox Maritime Logistics',
    category: '3D & Spatial',
    year: '2025',
    impact: '31% faster container berth turnaround across 6 terminals',
    summary:
      'Interactive WebGL 3D digital twin streaming 45,000 IoT crane and vessel telemetry events per second in the browser.',
    tags: ['Three.js', 'WebSockets', 'Rust', 'GCP'],
    caseStudySlug: 'velox-3d-digital-twin',
    gradient: 'from-[#061B3A] via-[#0A4185] to-[#56AEFF]',
  },
  {
    id: 'lumina-commerce',
    title: 'Lumina Spatial Configurator',
    client: 'Lumina Architectural Systems',
    category: 'E-Commerce',
    year: '2025',
    impact: '+58% enterprise custom order value in 90 days',
    summary:
      'Photorealistic real-time 3D lighting configurator integrated directly with ERP BOM pricing and CAD export.',
    tags: ['React Three Fiber', 'GLSL', 'Node.js', 'GraphQL'],
    caseStudySlug: 'lumina-spatial-configurator',
    gradient: 'from-[#07224A] via-[#087CF0] to-[#B8E2FF]',
  },
  {
    id: 'stratos-cloud',
    title: 'Stratos Multi-Cloud FinOps OS',
    client: 'Stratos Compute Corp',
    category: 'Cloud & SaaS',
    year: '2025',
    impact: '$14M annualized infrastructure savings for customers',
    summary:
      'Automated Kubernetes GPU autoscaler and cloud spend intelligence platform handling 180K cluster nodes.',
    tags: ['Terraform', 'Kubernetes', 'Go', 'TypeScript'],
    caseStudySlug: null,
    gradient: 'from-[#031026] via-[#0A2F63] to-[#168BFF]',
  },
  {
    id: 'solaris-grid',
    title: 'Solaris EV & Grid Orchestrator',
    client: 'Solaris Energy Networks',
    category: 'CleanTech',
    year: '2026',
    impact: '99.96% charger availability across 14,000 stations',
    summary:
      'Predictive energy load balancing and mobile driver super-app built on event-driven OCPP microservices.',
    tags: ['Flutter', 'Node.js', 'TimescaleDB', 'Azure'],
    caseStudySlug: null,
    gradient: 'from-[#061B3A] via-[#0E4B94] to-[#168BFF]',
  },
];

export const CASE_STUDIES = [
  {
    slug: 'novaledger-global-treasury',
    title: 'Architecting a Sub-20ms Global Treasury & Fraud Engine',
    client: 'NovaPay Financial Group',
    industry: 'FinTech & Banking',
    duration: '7 Months',
    heroMetric: '$1.9B+ Annualized Volume',
    summary:
      'How Narola Infotech replaced a fragmented regional banking monolith with an active-active Go & Kafka settlement mesh protected by real-time ML risk scoring.',
    metrics: [
      { value: '18ms', label: 'P95 Settlement Latency' },
      { value: '99.995%', label: 'Measured Uptime' },
      { value: '82%', label: 'Fraud False-Positives Cut' },
      { value: '3.4x', label: 'Developer Release Speed' },
    ],
    challenge:
      'NovaPay experienced severe settlement bottlenecks during end-of-quarter treasury spikes across 28 currencies. Their legacy batch architecture caused 40-minute reconciliation delays and rigid rule engines flagged legitimate enterprise transfers.',
    solution:
      'Our architects designed an idempotent event-sourced ledger in Go backed by partitioned Kafka streams and multi-region PostgreSQL. Simultaneously, our AI team deployed a gradient-boosted + transformer anomaly pipeline scoring transactions inline under 6ms.',
    architectureHighlights: [
      'Deterministic double-entry ledger with cryptographic audit trail',
      'Active-active multi-region failover across AWS us-east & eu-central',
      'Real-time React 19 treasury command center with WebSocket liquidity heatmaps',
      'Zero-trust mTLS service mesh with HashiCorp Vault dynamic secrets',
    ],
    stack: ['Go', 'Kafka', 'PostgreSQL', 'React 19', 'TypeScript', 'PyTorch', 'Kubernetes', 'AWS'],
  },
  {
    slug: 'aethermed-clinical-ai',
    title: 'Zero-Trust Clinical AI Copilot & FHIR Telemetry Hub',
    client: 'Aether Health Systems',
    industry: 'Healthcare & MedTech',
    duration: '5 Months',
    heroMetric: '64% Less Charting Time',
    summary:
      'Building a HIPAA-compliant ambient clinical intelligence platform that turns live consultations into structured HL7/FHIR records and care plans.',
    metrics: [
      { value: '64%', label: 'Charting Time Saved' },
      { value: '99.1%', label: 'ICD-10 Coding Precision' },
      { value: '42', label: 'Clinics Onboarded' },
      { value: '0', label: 'PHI Leakage Events' },
    ],
    challenge:
      'Physicians spent over 2.5 hours daily completing EHR documentation after clinic hours, leading to burnout and delayed patient follow-ups across 42 outpatient facilities.',
    solution:
      'Narola Infotech engineered a private-VPC clinical AI copilot combining streaming medical ASR, a domain-tuned medical summarization pipeline with inline citations, and bidirectional SMART-on-FHIR writebacks.',
    architectureHighlights: [
      'Automated PII/PHI de-identification proxy before LLM inference',
      'Citation-anchored clinical summaries linking every claim to transcript timestamps',
      'Offline-resilient Next.js clinician workspace with keyboard-first triage',
      'Full HIPAA BAA audit logging and immutable consent verification',
    ],
    stack: ['Python', 'FastAPI', 'PyTorch', 'Next.js', 'HL7 FHIR', 'AWS VPC', 'Terraform'],
  },
  {
    slug: 'velox-3d-digital-twin',
    title: 'Real-Time 3D WebGL Digital Twin for Maritime Logistics',
    client: 'Velox Maritime Logistics',
    industry: 'Logistics & Supply Chain',
    duration: '6 Months',
    heroMetric: '31% Faster Turnaround',
    summary:
      'Transforming 45,000 IoT telemetry signals per second into a 60fps interactive 3D port command center accessible from any desktop browser.',
    metrics: [
      { value: '60fps', label: '3D Scene Frame Rate' },
      { value: '31%', label: 'Berth Turnaround Gain' },
      { value: '45K/s', label: 'IoT Events Streamed' },
      { value: '100%', label: 'Browser Native (No Install)' },
    ],
    challenge:
      'Terminal operators relied on disconnected spreadsheets and 2D SCADA tables, making it nearly impossible to spot crane congestion or container yard bottlenecks in real time.',
    solution:
      'Our 3D WebGL and Rust systems engineers partnered to build a high-compression binary WebSocket stream feeding an instanced Three.js port twin with predictive collision and congestion overlays.',
    architectureHighlights: [
      'GPU-instanced rendering for 25,000+ dynamic containers at 60fps',
      'Rust edge ingestion gateway compressing telemetry payloads by 78%',
      'Time-scrubbing replay engine to audit operational incidents',
      'Predictive berth-allocation simulator powered by historical turnaround models',
    ],
    stack: ['Three.js', 'React Three Fiber', 'Rust', 'WebSockets', 'TimescaleDB', 'GCP', 'GKE'],
  },
  {
    slug: 'lumina-spatial-configurator',
    title: 'Photorealistic 3D Spatial Configurator & Instant ERP Quoting',
    client: 'Lumina Architectural Systems',
    industry: 'E-Commerce & Manufacturing',
    duration: '4 Months',
    heroMetric: '+58% Order Value Lift',
    summary:
      'Replacing static PDF catalogs with an interactive 3D architectural lighting configurator wired straight to live manufacturing BOM pricing.',
    metrics: [
      { value: '+58%', label: 'Avg Custom Order Value' },
      { value: '1.1s', label: 'Initial 3D Asset Load' },
      { value: '4.8x', label: 'Quote-to-Close Speed' },
      { value: '99.4%', label: 'BOM Accuracy' },
    ],
    challenge:
      'Architects waited 5–7 business days for custom fixture quotes because sales engineers had to manually verify tolerances and electrical loads across spreadsheets.',
    solution:
      'We built an ultra-lightweight PBR 3D configurator with real-time ray-approximated illumination previews, automated spec-sheet PDF generation, and instant GraphQL ERP pricing validation.',
    architectureHighlights: [
      'Draco & KTX2 compressed 3D modular assemblies under 2.4MB',
      'Custom GLSL shader simulating warm-to-cool Kelvin color temperatures',
      'Deterministic constraint engine preventing invalid electrical pairings',
      'One-click BIM/CAD export and instant checkout integration',
    ],
    stack: ['React Three Fiber', 'GLSL', 'TypeScript', 'Node.js', 'GraphQL', 'Cloudflare CDN'],
  },
];

export const PROCESS_PHASES = [
  {
    step: '01',
    title: 'Strategic Discovery & Alignment',
    duration: 'Weeks 1–2',
    summary:
      'We dissect your business model, user workflows, technical debt, and competitive landscape to define measurable ROI targets before writing a single line of production code.',
    outputs: ['Product Vision & KPI Matrix', 'User Journey Blueprints', 'Risk & Compliance Assessment'],
  },
  {
    step: '02',
    title: 'System & Experience Architecture',
    duration: 'Weeks 2–4',
    summary:
      'Our principal architects and design directors craft interactive Figma prototypes, 3D motion concepts, API contracts, and resilient cloud topology diagrams.',
    outputs: ['Interactive Design System', 'Cloud & Data Schema Specs', 'Security & Threat Model'],
  },
  {
    step: '03',
    title: 'Agile Pod Engineering',
    duration: 'Sprints (2-Week Cadence)',
    summary:
      'Dedicated cross-functional pods ship production increments every two weeks with live staging previews, automated test gates, and transparent telemetry.',
    outputs: ['CI/CD Staging Environments', 'Automated Unit & E2E Suites', 'Weekly Executive Demos'],
  },
  {
    step: '04',
    title: 'AI, 3D & Performance Hardening',
    duration: 'Pre-Launch Phase',
    summary:
      'We stress-test concurrency at 10x peak load, benchmark Core Web Vitals and 60fps WebGL budgets, and audit every API endpoint against OWASP standards.',
    outputs: ['k6 Load Benchmarks', 'Penetration & SAST Clearance', 'Lighthouse 95+ Verification'],
  },
  {
    step: '05',
    title: 'Zero-Downtime Global Launch',
    duration: 'Cutover & Release',
    summary:
      'Canary rollouts, blue-green traffic shifting, and real-time observability dashboards ensure your launch day feels calm, predictable, and seamless.',
    outputs: ['Blue-Green Production Cutover', '24/7 Launch War-Room', 'Executive Telemetry Handover'],
  },
  {
    step: '06',
    title: 'Autonomous Evolution & Scale',
    duration: 'Continuous Growth',
    summary:
      'Post-launch, our SRE and product squads optimize conversion funnels, fine-tune AI accuracy on real telemetry, and expand features as your market grows.',
    outputs: ['SLA Uptime Guarantees', 'Quarterly Architecture Reviews', 'FinOps & Model Tuning'],
  },
];

export const TECH_STACK_CATEGORIES = [
  {
    category: 'Frontend & Spatial 3D',
    description: 'Razor-sharp interfaces, edge rendering, and hardware-accelerated 3D web graphics.',
    items: [
      { name: 'React 19', role: 'Core UI Runtime', level: 'Primary' },
      { name: 'Next.js 15', role: 'SSR & Edge Routing', level: 'Primary' },
      { name: 'TypeScript', role: 'End-to-End Type Safety', level: 'Primary' },
      { name: 'Three.js / R3F', role: 'Interactive 3D & Shaders', level: 'Specialist' },
      { name: 'Tailwind CSS', role: 'Design Token Engine', level: 'Primary' },
      { name: 'Framer Motion / GSAP', role: 'Choreographed Motion', level: 'Specialist' },
    ],
  },
  {
    category: 'Backend & Distributed Systems',
    description: 'High-concurrency APIs, real-time streaming, and fault-tolerant enterprise cores.',
    items: [
      { name: 'Node.js / NestJS', role: 'API & BFF Orchestration', level: 'Primary' },
      { name: 'Go (Golang)', role: 'Low-Latency Microservices', level: 'Primary' },
      { name: 'Python / FastAPI', role: 'AI & Data Backends', level: 'Primary' },
      { name: 'Rust', role: 'High-Throughput Gateways', level: 'Specialist' },
      { name: 'GraphQL / gRPC', role: 'Typed Service Contracts', level: 'Primary' },
      { name: 'Apache Kafka', role: 'Event Streaming Mesh', level: 'Primary' },
    ],
  },
  {
    category: 'AI, Machine Learning & Data',
    description: 'Private LLM architectures, multi-agent orchestration, and real-time analytical pipelines.',
    items: [
      { name: 'PyTorch', role: 'Custom Model Training', level: 'Primary' },
      { name: 'LangGraph / Agents', role: 'Autonomous Workflows', level: 'Primary' },
      { name: 'Pinecone / pgvector', role: 'Semantic Vector Search', level: 'Primary' },
      { name: 'PostgreSQL', role: 'Transactional Core', level: 'Primary' },
      { name: 'Snowflake / BigQuery', role: 'Enterprise Lakehouse', level: 'Specialist' },
      { name: 'Ray / vLLM', role: 'Distributed Inference', level: 'Specialist' },
    ],
  },
  {
    category: 'Cloud, DevOps & Security',
    description: 'Self-healing multi-region infrastructure, GitOps automation, and zero-trust compliance.',
    items: [
      { name: 'AWS / GCP / Azure', role: 'Multi-Cloud Foundations', level: 'Primary' },
      { name: 'Kubernetes', role: 'Container Orchestration', level: 'Primary' },
      { name: 'Terraform / Pulumi', role: 'Infrastructure-as-Code', level: 'Primary' },
      { name: 'Docker & ArgoCD', role: 'GitOps Delivery', level: 'Primary' },
      { name: 'OpenTelemetry', role: 'Full-Stack Observability', level: 'Primary' },
      { name: 'HashiCorp Vault', role: 'Zero-Trust Secrets', level: 'Specialist' },
    ],
  },
];

export const INSIGHTS_POSTS = [
  {
    slug: 'engineering-autonomous-enterprise-ai-agents',
    title: 'Engineering Autonomous AI Agents That Enterprises Actually Trust',
    category: 'Artificial Intelligence',
    date: 'Nov 18, 2026',
    readTime: '7 min read',
    author: { name: 'Aarav Mehta', role: 'VP of AI Architecture' },
    excerpt:
      'Why prompt wrappers fail in production—and how deterministic tool contracts, eval harnesses, and shadow verification unlock safe autonomous workflows.',
    content: [
      'Most enterprise AI initiatives stall between impressive demo and production rollout. The gap rarely comes from model intelligence; it comes from missing software engineering rigor around non-deterministic outputs.',
      'At Narola Infotech, we treat LLM agents like distributed microservices: every tool invocation requires strict JSON schema validation, idempotency keys, role-scoped permissions, and an automated rollback path.',
      'Second, evaluation must run continuously in CI. Before any prompt or retrieval change reaches users, our golden-dataset harnesses verify accuracy, citation fidelity, latency, and refusal boundaries across hundreds of adversarial scenarios.',
      'Finally, human-in-the-loop checkpoints should be dynamic rather than static. High-confidence routine actions execute autonomously, while high-value financial or clinical mutations surface a 1-click approval card with full reasoning provenance.',
    ],
  },
  {
    slug: 'webgl-3d-spatial-interfaces-for-b2b-saas',
    title: 'Beyond Flat Dashboards: 3D Spatial Interfaces for Complex B2B Systems',
    category: '3D & UX Design',
    date: 'Nov 04, 2026',
    readTime: '6 min read',
    author: { name: 'Elena Vance', role: 'Creative Director, Experience' },
    excerpt:
      'How hardware-accelerated Three.js digital twins and spatial topologies compress hours of tabular log hunting into instant visual comprehension.',
    content: [
      'Modern cloud infrastructure, supply chains, and IoT fleets are inherently spatial and relational. Flattening them into 14-column tables forces operators to reconstruct mental maps manually under pressure.',
      'By pairing React Three Fiber with GPU-instanced geometry and lightweight custom shaders, web applications can render tens of thousands of live operational states at a steady 60 frames per second without plugins.',
      'The secret to usable 3D in enterprise software is restraint: clear camera presets, crisp typographic HUD overlays, progressive asset compression (Draco and KTX2), and instant keyboard-accessible 2D drill-downs.',
    ],
  },
  {
    slug: 'zero-downtime-monolith-to-event-mesh',
    title: 'Zero-Downtime Migrations: Moving From Legacy Monoliths to Event Meshes',
    category: 'Cloud Architecture',
    date: 'Oct 21, 2026',
    readTime: '8 min read',
    author: { name: 'Rohan Kulkarni', role: 'Principal Systems Architect' },
    excerpt:
      'A practical blueprint using Change Data Capture, shadow traffic parity testing, and Strangler Fig routing for high-volume platforms.',
    content: [
      'A big-bang rewrite is almost always an existential risk for an active platform. Customers cannot pause transactions for twelve months while engineering rebuilds parity.',
      'Instead, we introduce an edge API gateway and Change Data Capture (CDC) stream over the legacy database. New domain services subscribe to real business events without altering legacy code paths.',
      'Before flipping live writes, we replay mirrored read traffic through the new service and diff every response field automatically—achieving mathematical confidence before cutover.',
    ],
  },
  {
    slug: 'cutting-kubernetes-gpu-spend-by-40-percent',
    title: 'FinOps at Scale: Cutting Multi-Region Kubernetes & GPU Spend by 42%',
    category: 'DevOps & FinOps',
    date: 'Oct 05, 2026',
    readTime: '5 min read',
    author: { name: 'Sophia Chen', role: 'Head of Cloud & SRE' },
    excerpt:
      'Practical tactics combining Karpenter spot consolidation, fractional GPU scheduling, and cold-tier telemetry pruning.',
    content: [
      'AI workloads and sprawling microservices often inflate cloud bills faster than revenue scales. Idle GPU nodes and over-provisioned observability ingestion routinely consume 35% of monthly spend.',
      'With Karpenter node consolidation, burst-aware spot pools for non-critical batch inference, and dynamic request batching via vLLM, teams routinely cut compute costs nearly in half while improving P95 tail latency.',
    ],
  },
  {
    slug: 'design-tokens-bridging-figma-and-react-19',
    title: 'Living Design Systems: Syncing Figma Tokens Directly to Production Code',
    category: 'Design Engineering',
    date: 'Sep 19, 2026',
    readTime: '5 min read',
    author: { name: 'Liam Brooks', role: 'Staff Design Technologist' },
    excerpt:
      'Eliminating design-to-engineering drift with W3C design tokens, automated PR pipelines, and WCAG contrast enforcement.',
    content: [
      'Design systems fail when Figma libraries and React component repositories drift apart. Automated token pipelines treat color, spacing, elevation, and motion curves as a single versioned source of truth.',
      'Every designer update opens a validated pull request with automated visual regression snapshots and WCAG AA contrast verification built right in.',
    ],
  },
  {
    slug: 'zero-trust-security-for-ai-first-products',
    title: 'Zero-Trust Security Patterns for AI-First SaaS Applications',
    category: 'Cybersecurity',
    date: 'Sep 02, 2026',
    readTime: '6 min read',
    author: { name: 'Vikram Nair', role: 'Director of Security Engineering' },
    excerpt:
      'Preventing prompt injection, tenant data cross-contamination, and unauthorized tool execution in multi-tenant AI platforms.',
    content: [
      'When an application connects natural language interfaces to internal APIs and vector stores, traditional perimeter firewalls are no longer enough.',
      'Multi-tenant vector namespaces must enforce tenant filtering at the query engine level—never post-retrieval—and every tool call executed by an AI layer must inherit the caller’s exact OAuth scopes.',
    ],
  },
];

export const CAREERS_POSITIONS = [
  {
    id: 'principal-ai-engineer',
    title: 'Principal AI & Agent Systems Engineer',
    department: 'AI & Data',
    location: 'San Francisco / Remote',
    type: 'Full-Time',
    experience: '7+ Years',
    comp: '$185K – $235K + Equity',
    summary:
      'Lead the architecture of multi-agent enterprise platforms, private RAG knowledge graphs, and high-throughput GPU inference pipelines.',
    responsibilities: [
      'Architect production LLM orchestration frameworks with strict evaluation harnesses',
      'Mentor senior ML engineers and partner directly with Fortune 500 CTOs',
      'Optimize latency, token economics, and zero-trust data governance',
    ],
    requirements: ['Deep mastery of Python, PyTorch, vector databases, and distributed APIs', 'Proven track record shipping production AI systems at scale'],
  },
  {
    id: 'senior-3d-webgl-developer',
    title: 'Senior 3D WebGL & Creative Technologist',
    department: 'Experience & 3D',
    location: 'Remote (Global)',
    type: 'Full-Time',
    experience: '5+ Years',
    comp: '$150K – $195K + Bonus',
    summary:
      'Craft breathtaking 60fps Three.js / React Three Fiber product configurators, digital twins, and custom GLSL shader experiences.',
    responsibilities: [
      'Engineer interactive 3D web flagships and spatial enterprise control rooms',
      'Write custom GLSL post-processing shaders and procedural geometry pipelines',
      'Collaborate closely with Creative Directors on motion choreography',
    ],
    requirements: ['Expertise in Three.js, React Three Fiber, GLSL, and React 19', 'Portfolio demonstrating 60fps WebGL optimization'],
  },
  {
    id: 'staff-cloud-architect',
    title: 'Staff Cloud & Kubernetes Architect',
    department: 'Cloud & SRE',
    location: 'San Francisco / Surat Hybrid',
    type: 'Full-Time',
    experience: '6+ Years',
    comp: '$165K – $210K + Bonus',
    summary:
      'Design multi-region AWS/GCP Kubernetes topologies, Terraform IaC platforms, and self-healing observability meshes.',
    responsibilities: [
      'Own global multi-region infrastructure blueprints and FinOps governance',
      'Implement GitOps workflows with ArgoCD, OpenTelemetry, and chaos engineering',
      'Guide clients through SOC2, ISO 27001, and HIPAA infrastructure hardening',
    ],
    requirements: ['AWS/GCP certifications, Kubernetes CKA/CKS, Terraform, Go/Python automation'],
  },
  {
    id: 'senior-fullstack-ts-engineer',
    title: 'Senior Full-Stack Engineer (TypeScript / Go)',
    department: 'Core Engineering',
    location: 'Surat / Remote',
    type: 'Full-Time',
    experience: '4+ Years',
    comp: '$120K – $160K (or regional parity)',
    summary:
      'Build ultra-fast multi-tenant SaaS platforms using React 19, Next.js, Go microservices, and distributed PostgreSQL.',
    responsibilities: [
      'Deliver end-to-end features across crisp React UIs and high-throughput APIs',
      'Maintain >85% automated test coverage and sub-50ms P95 response times',
      'Participate in architecture RFCs and code quality reviews',
    ],
    requirements: ['Strong TypeScript, React, Node.js or Go, PostgreSQL, and Redis experience'],
  },
  {
    id: 'lead-product-designer',
    title: 'Lead Product & Design Systems Designer',
    department: 'Design Studio',
    location: 'Remote (US / EU / India)',
    type: 'Full-Time',
    experience: '5+ Years',
    comp: '$135K – $175K + Bonus',
    summary:
      'Shape futuristic enterprise interfaces, tokenized Figma systems, and flagship digital experiences for global technology brands.',
    responsibilities: [
      'Lead end-to-end UX discovery, visual direction, and interactive prototyping',
      'Build scalable W3C design token systems in Figma',
      'Partner with 3D engineers to pioneer spatial UI patterns',
    ],
    requirements: ['Mastery of Figma variables/tokens, B2B/SaaS product craft, and motion prototyping'],
  },
  {
    id: 'senior-security-qa-lead',
    title: 'Lead Security & Automation QA Architect',
    department: 'Trust & Quality',
    location: 'Surat / Remote',
    type: 'Full-Time',
    experience: '5+ Years',
    comp: '$125K – $165K + Bonus',
    summary:
      'Champion zero-trust security reviews, Playwright E2E test architectures, and k6 high-concurrency stress certification.',
    responsibilities: [
      'Embed automated SAST/DAST and Playwright regression suites into every CI pipeline',
      'Conduct application threat modeling and OWASP remediation workshops',
      'Certify mission-critical launches under 10x load simulations',
    ],
    requirements: ['Playwright, k6, OWASP AppSec, CI/CD security tooling, and API testing'],
  },
];
