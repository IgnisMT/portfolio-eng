export type Locale = 'es' | 'en';
export type PaletteId = 'crimson-midnight' | 'obsidian-champagne' | 'volcanic-forge';
export type DomainIcon =
  | 'layers'
  | 'shield-check'
  | 'database'
  | 'cloud'
  | 'code'
  | 'lock'
  | 'cpu'
  | 'server'
  | 'briefcase'
  | 'graduation-cap'
  | 'heart-handshake'
  | 'globe';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface ProjectItem {
  slug: string;
  category: 'web' | 'security' | 'data' | 'fullstack';
  year: string;
  featured: boolean;
  icon: DomainIcon;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  architecture: LocalizedText;
  impact: LocalizedText;
  role: LocalizedText;
  metrics: Array<{ value: string; label: LocalizedText }>;
  stack: string[];
  image?: string;
  video?: string;
  visualVariant: 'ai-ops' | 'cloud-mesh' | 'data-svg' | 'sql-svg' | 'enterprise-svg';
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  period: string;
  yearMark: string;
  kind: 'work' | 'community' | 'education';
  icon: DomainIcon;
  role: LocalizedText;
  company: string;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: Array<LocalizedText>;
  tags: string[];
}

export interface CertificationGroup {
  issuer: string;
  badgeLabel: LocalizedText;
  items: Array<{
    title: string;
    date: LocalizedText;
    detail?: LocalizedText;
  }>;
}

export interface StackDomain {
  id: string;
  icon: DomainIcon;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: Array<{
    name: string;
    context: LocalizedText;
    core?: boolean;
  }>;
}

/**
 * ============================================================================
 * PERFIL REAL — MICHAEL JOSÉ TENORIO FIGUEROA
 * Archivo central de datos bilingüe (ES / EN).
 * ============================================================================
 */
export const profile = {
  /** Paleta inicial WCAG 2.0 AAA: 'crimson-midnight' | 'obsidian-champagne' | 'volcanic-forge' */
  defaultPalette: 'crimson-midnight' as PaletteId,

  identity: {
    name: 'Michael Tenorio',
    fullName: 'Michael José Tenorio Figueroa',
    monogram: 'MT',
    handle: '@IgnisMT',
    role: {
      es: 'Ingeniero Informático · Desarrollo Web, Datos & Seguridad de la Información',
      en: 'Computer Engineer · Full-Stack Web, Data Engineering & Information Security',
    },
    headline: {
      es: 'Construyo software seguro, datos escalables y experiencias web pensadas de principio a fin.',
      en: 'Building secure software, scalable data pipelines, and web platforms engineered end to end.',
    },
    subheadline: {
      es: 'Estudiante de último cuatrimestre de Ingeniería Informática (97% en ULACIT, San José, Costa Rica), con experiencia real desarrollando producción remota para EE. UU. con Astro, Cloudflare Workers, .NET, Node.js, AWS, SQL Server y criptografía aplicada.',
      en: 'Final-term Computer Engineering student (97% completed at ULACIT, San José, Costa Rica) with remote US production experience across Astro, Cloudflare Workers, .NET, Node.js, AWS, SQL Server, and applied cryptography.',
    },
    location: {
      city: 'San José, Costa Rica',
      timezone: 'America/Costa_Rica',
      timezoneLabel: 'CST · UTC-6',
      coordinates: '9.9281° N · 84.0907° W',
    },
    availability: {
      isAvailable: true,
      es: 'Disponible desde enero 2027 · Práctica Profesional II o puesto en Software, Datos o Seguridad',
      en: 'Available Jan 2027 · Internship II or Software, Data & InfoSec Roles',
    },
  },

  contact: {
    email: 'mtenorio.eng@gmail.com',
    phone: '(+506) 8612-6350',
    phoneHref: 'tel:+50686126350',
    github: 'https://github.com/IgnisMT',
    linkedin: 'https://www.linkedin.com/in/michael-tenorio-figueroa-5b9091292/',
    cvUrlEs: '/cv-es.pdf',
    cvUrlEn: '/cv-en.pdf',
    /** Opcional: activa tu video de Google Flow poniéndolo en /public/videos/hero-ambient.mp4 */
    heroVideoPath: '/videos/hero-ambient.mp4',
  },

  heroStats: [
    {
      value: '97%',
      label: { es: 'Avance Ing. Informática (39/40 cursos)', en: 'B.Sc. Progress (39/40 courses)' },
    },
    {
      value: '3.7M+',
      label: { es: 'Registros integrados en SQL Server', en: 'Records processed in SQL Server' },
    },
    {
      value: 'C1',
      label: { es: 'Inglés profesional (810h Intensa)', en: 'Professional English (810h Intensa)' },
    },
  ],

  kineticBands: {
    top: {
      es: [
        'SEGURIDAD DESDE EL DISEÑO',
        'ASTRO & CLOUDFLARE WORKERS',
        '.NET · NODE.JS · PHP',
        'CRIPTOGRAFÍA APLICADA',
        'AWS GLUE & ATHENA',
        'WCAG 2.0 AAA',
      ],
      en: [
        'SECURITY BY DESIGN',
        'ASTRO & CLOUDFLARE WORKERS',
        '.NET · NODE.JS · PHP',
        'APPLIED CRYPTOGRAPHY',
        'AWS GLUE & ATHENA',
        'WCAG 2.0 AAA',
      ],
    },
    bottom: {
      es: [
        'SQL SERVER · T-SQL',
        'REACT & TYPESCRIPT',
        'CLOUDFLARE TURNSTILE & CSP',
        'SAN JOSÉ, COSTA RICA · UTC-6',
        'PYTHON & NLP',
        'INGLÉS C1',
      ],
      en: [
        'SQL SERVER · T-SQL',
        'REACT & TYPESCRIPT',
        'CLOUDFLARE TURNSTILE & CSP',
        'SAN JOSÉ, COSTA RICA · UTC-6',
        'PYTHON & NLP',
        'C1 ENGLISH',
      ],
    },
  },

  architectureLayers: [
    {
      layerCode: 'L01 // FRONTEND, SEO & ACCESIBILIDAD',
      icon: 'layers' as DomainIcon,
      title: {
        es: 'Interfaces Rápidas, Accesibles y Claras',
        en: 'Fast, Accessible & Clear Interfaces',
      },
      description: {
        es: 'Sitios y aplicaciones en Astro, React y Tailwind CSS con animaciones fluidas, soporte para movimiento reducido, contraste WCAG AAA y SEO técnico desde el primer despliegue.',
        en: 'Web platforms built with Astro, React, and Tailwind CSS featuring GPU-smooth motion, reduced-motion support, WCAG AAA contrast, and technical SEO from day one.',
      },
      specs: ['Astro & React', 'Tailwind CSS', 'WCAG AAA & SEO'],
    },
    {
      layerCode: 'L02 // SEGURIDAD, API & BORDES',
      icon: 'shield-check' as DomainIcon,
      title: {
        es: 'Seguridad de la Información desde el Inicio',
        en: 'Security-First APIs & Edge Controls',
      },
      description: {
        es: 'Validación compartida cliente/servidor con Zod, límites de envío por IP, protección antibots con Cloudflare Turnstile, cabeceras CSP estrictas y cifrado en capas (ECC, RSA, ElGamal y AES-256).',
        en: 'Shared client/server validation with Zod, IP rate-limiting, Cloudflare Turnstile anti-bot defense, strict CSP headers, and layered encryption (ECC, RSA, ElGamal, AES-256).',
      },
      specs: ['Cloudflare Workers', 'Turnstile & CSP', 'Criptografía & Zod'],
    },
    {
      layerCode: 'L03 // DATOS, SQL & ANALÍTICA CLOUD',
      icon: 'database' as DomainIcon,
      title: {
        es: 'Modelado Relacional y Procesamiento Masivo',
        en: 'Relational Modeling & Cloud Analytics',
      },
      description: {
        es: 'Diseño normalizado en SQL Server, PostgreSQL y MongoDB, consolidación de millones de registros en T-SQL y pipelines analíticos en AWS Glue, Athena y S3 con tableros en Streamlit y Plotly.',
        en: 'Normalized schemas across SQL Server, PostgreSQL, and MongoDB, multi-million-row T-SQL consolidation, and serverless AWS Glue/Athena/S3 analytics with Streamlit and Plotly.',
      },
      specs: ['SQL Server / T-SQL', 'AWS Glue & Athena', 'PostgreSQL & MongoDB'],
    },
    {
      layerCode: 'L04 // DOCUMENTACIÓN, QA & ENTREGA',
      icon: 'cloud' as DomainIcon,
      title: {
        es: 'Calidad Verificable y Traspaso Limpio',
        en: 'Verifiable Quality & Clean Handoff',
      },
      description: {
        es: 'Auditorías con Lighthouse, pruebas de API en Postman, monitoreo con Prometheus/Grafana y repositorios documentados listos para ser operados por cualquier equipo.',
        en: 'Lighthouse audits, Postman API verification, Prometheus/Grafana monitoring, and thoroughly documented repositories ready for seamless team handoff.',
      },
      specs: ['Lighthouse & Postman', 'Prometheus & Grafana', 'Git / Scrum / Docs'],
    },
  ],

  projects: [
    {
      slug: 'prevent-medical-llc',
      category: 'web',
      year: '2026',
      featured: true,
      icon: 'globe',
      title: {
        es: 'Prevent Medical LLC — Sitio Corporativo en Producción',
        en: 'Prevent Medical LLC — Production Corporate Web Platform',
      },
      subtitle: {
        es: 'Experiencia Profesional I · Boca Raton, Florida, EE. UU. (Remoto)',
        en: 'Professional Internship I · Boca Raton, Florida, USA (Remote)',
      },
      summary: {
        es: 'Construí y documenté de principio a fin el sitio informativo de esta distribuidora de equipo de compresión secuencial con Astro, Tailwind CSS y Cloudflare Workers, dirigido a hospitales, centros de cirugía ambulatoria y pacientes en casa.',
        en: 'Designed, built, and documented the end-to-end corporate web platform for a Florida sequential compression medical supplier using Astro, Tailwind CSS, and Cloudflare Workers.',
      },
      challenge: {
        es: 'El sitio debía ofrecer contacto seguro para clínicas y pacientes sin recopilar datos clínicos sensibles (manteniéndose fuera del alcance de HIPAA), cumplir estrictas cabeceras de seguridad y verificar contenido normativo sobre prevención de trombosis (ley HB 1421 de Florida).',
        en: 'The platform needed secure contact intake for hospitals and patients without collecting clinical fields (staying out of HIPAA scope), hardened security headers, and verified legislative references for Florida HB 1421.',
      },
      architecture: {
        es: 'Frontend estático ultrarrápido en Astro + Tailwind CSS desplegado en el Edge junto a Cloudflare Workers para el formulario: validación compartida cliente/servidor con Zod, rate-limiting por IP, Cloudflare Turnstile antibots, política CSP, SEO técnico y soporte `prefers-reduced-motion`.',
        en: 'Static-first Astro + Tailwind CSS frontend paired with Cloudflare Workers for form processing: shared client/server Zod validation, IP rate-limiting, Cloudflare Turnstile anti-bot checks, strict CSP headers, technical SEO, and reduced-motion accessibility.',
      },
      impact: {
        es: 'Entrega completa con repositorio documentado, despliegue preparado y traspaso formal al supervisor (198 horas acreditadas). Además, la auditoría contra fuentes oficiales de la ley HB 1421 permitió detectar y corregir dos errores en el material impreso del cliente.',
        en: 'Delivered fully documented repository, deployment setup, and supervisor handoff (198 accredited hours). Direct verification of Florida HB 1421 also uncovered and fixed two factual errors in the client’s printed materials.',
      },
      role: {
        es: 'Practicante de Desarrollo Web (End-to-End)',
        en: 'Web Development Intern (End-to-End)',
      },
      metrics: [
        { value: '198h', label: { es: 'Horas acreditadas', en: 'Accredited hours' } },
        { value: 'Edge', label: { es: 'Workers + Turnstile + CSP', en: 'Workers + Turnstile + CSP' } },
        { value: 'HB 1421', label: { es: '2 errores detectados y corregidos', en: '2 print errors caught' } },
      ],
      stack: ['Astro', 'Tailwind CSS', 'Cloudflare Workers', 'Cloudflare Turnstile', 'Zod', 'CSP & SEO'],
      image: '/images/project-cloud-mesh.jpg',
      visualVariant: 'cloud-mesh',
      repoUrl: 'https://github.com/IgnisMT',
    },
    {
      slug: 'cryptomedic-security',
      category: 'security',
      year: '2026',
      featured: true,
      icon: 'lock',
      title: {
        es: 'Cryptomedic Security — Expedientes con Cifrado en Capas',
        en: 'Cryptomedic Security — Multi-Layer Encrypted Medical Records',
      },
      subtitle: {
        es: 'Seguridad de la Información · Criptografía Aplicada',
        en: 'Information Security · Applied Cryptography',
      },
      summary: {
        es: 'Sistema de expedientes médicos diseñado para proteger información clínica sensible mediante cifrado en capas combinando ECC, RSA, ElGamal y AES-256 sobre Node.js, React y Supabase.',
        en: 'Medical record management system protecting sensitive clinical data through multi-layer encryption combining ECC, RSA, ElGamal, and AES-256 with Node.js, React, and Supabase.',
      },
      challenge: {
        es: 'Resguardar registros médicos altamente sensibles minimizando la exposición de datos en reposo y en tránsito, coordinando responsabilidades técnicas claras dentro de un equipo de tres desarrolladores.',
        en: 'Safeguarding highly sensitive clinical records in transit and at rest while coordinating modular architecture cleanly across a three-engineer team.',
      },
      architecture: {
        es: 'Arquitectura modular separada en criptografía, backend API en Node.js con persistencia en Supabase e interfaz en React. Esquema híbrido de cifrado simétrico (AES-256) protegido por intercambio y firma asimétrica (ECC, RSA y ElGamal).',
        en: 'Modular separation across cryptography, Node.js backend API backed by Supabase, and React UI — combining AES-256 symmetric payload encryption with ECC, RSA, and ElGamal asymmetric key workflows.',
      },
      impact: {
        es: 'Demostración práctica de defensa en profundidad aplicada a datos clínicos con trazabilidad clara entre capas criptográficas, autenticación y experiencia de usuario.',
        en: 'Demonstrated defense-in-depth applied to clinical data with clean separation between cryptographic primitives, access control, and frontend usability.',
      },
      role: {
        es: 'Desarrollador de Seguridad & Arquitectura',
        en: 'Security & Architecture Developer',
      },
      metrics: [
        { value: '4 Alg.', label: { es: 'ECC · RSA · ElGamal · AES-256', en: 'ECC · RSA · ElGamal · AES-256' } },
        { value: '3 Mód.', label: { es: 'Cripto · Backend · Interfaz', en: 'Crypto · Backend · UI' } },
        { value: '256-bit', label: { es: 'Protección de datos sensibles', en: 'Sensitive payload encryption' } },
      ],
      stack: ['Node.js', 'React', 'Supabase', 'AES-256', 'ECC & RSA', 'ElGamal'],
      image: '/images/project-ai-ops.jpg',
      video: '/videos/project-ai-ops.mp4',
      visualVariant: 'ai-ops',
      repoUrl: 'https://github.com/IgnisMT',
    },
    {
      slug: 'aws-analytics-pipeline',
      category: 'data',
      year: '2025',
      featured: true,
      icon: 'cloud',
      title: {
        es: 'Pipeline Analítico Serverless en AWS',
        en: 'Serverless Cloud Analytics Pipeline on AWS',
      },
      subtitle: {
        es: 'Ingeniería de Datos · AWS Glue, Athena, S3 & Streamlit',
        en: 'Data Engineering · AWS Glue, Athena, S3 & Streamlit',
      },
      summary: {
        es: 'Flujo completo de ingesta, catalogación y consulta analítica sobre el dataset US Baby Names en AWS, expuesto mediante un tablero interactivo de 10 visualizaciones con Streamlit, Plotly y pyathena.',
        en: 'End-to-end cloud ingestion, cataloging, and serverless querying workflow over the US Baby Names dataset on AWS, published as a 10-chart interactive dashboard using Streamlit, Plotly, and pyathena.',
      },
      challenge: {
        es: 'Transformar datos crudos almacenados en la nube en consultas SQL rápidas sin aprovisionar servidores dedicados, permitiendo exploración visual intuitiva para usuarios no técnicos.',
        en: 'Turning raw cloud-stored datasets into fast SQL analytics without managing dedicated database servers, paired with clear interactive charts for non-technical viewers.',
      },
      architecture: {
        es: 'Almacenamiento en Amazon S3, descubrimiento de esquemas con AWS Glue Data Catalog, consultas SQL serverless en Amazon Athena conectadas vía `pyathena` a una app analítica en Python (Streamlit + Plotly).',
        en: 'Amazon S3 data lake storage, schema discovery via AWS Glue Data Catalog, serverless SQL querying through Amazon Athena, and live Python visualization using pyathena, Streamlit, and Plotly.',
      },
      impact: {
        es: 'Tablero reproducible de 10 visualizaciones interactivas con arquitectura 100% serverless, bajo costo operativo y separación limpia entre capa de datos y capa analítica.',
        en: 'Reproducible 10-visualization interactive analytics app with 100% serverless cost efficiency and clean separation between storage, query engine, and presentation.',
      },
      role: {
        es: 'Ingeniero de Datos (Proyecto Académico)',
        en: 'Data Engineer (Academic Project)',
      },
      metrics: [
        { value: '10', label: { es: 'Visualizaciones interactivas', en: 'Interactive visualizations' } },
        { value: '100%', label: { es: 'Consulta serverless Athena', en: 'Serverless Athena queries' } },
        { value: 'AWS', label: { es: 'Glue · Athena · S3', en: 'Glue · Athena · S3' } },
      ],
      stack: ['AWS Glue', 'Amazon Athena', 'Amazon S3', 'Python', 'Streamlit', 'Plotly', 'pyathena'],
      visualVariant: 'data-svg',
      repoUrl: 'https://github.com/IgnisMT',
    },
    {
      slug: 'sql-server-massive-processing',
      category: 'data',
      year: '2025',
      featured: true,
      icon: 'database',
      title: {
        es: 'Procesamiento a Gran Escala — 3.7M de Registros',
        en: 'Large-Scale Data Processing — 3.7M Records',
      },
      subtitle: {
        es: 'Bases de Datos · SQL Server & T-SQL Avanzado',
        en: 'Databases · SQL Server & Advanced T-SQL',
      },
      summary: {
        es: 'Integración y consolidación de 3,7 millones de registros del padrón electoral en SQL Server mediante scripts T-SQL, diccionarios de datos documentados y diseño normalizado de 12 tablas con procedimientos almacenados.',
        en: 'Consolidated 3.7 million electoral registry records in SQL Server using structured T-SQL cursor scripts and documented data dictionaries, alongside a 12-table normalized service management schema.',
      },
      challenge: {
        es: 'Ingestar y consolidar millones de registros con reglas estrictas de integridad y trazabilidad documental, garantizando consistencia relacional y consultas predecibles.',
        en: 'Consolidating millions of records under strict referential integrity rules while maintaining clear data dictionaries and reliable query performance.',
      },
      architecture: {
        es: 'Scripts de consolidación en T-SQL con manejo estructurado de cursores, modelo relacional normalizado en 12 tablas, procedimientos almacenados encapsulados, restricciones de integridad y diccionarios técnicos.',
        en: 'T-SQL consolidation routines with cursor processing, 12-table normalized relational schema, encapsulated stored procedures, integrity constraints, and technical data dictionaries.',
      },
      impact: {
        es: 'Consolidación completa y auditada de 3.7 millones de filas junto a un esquema empresarial listo para producción con integridad referencial garantizada.',
        en: 'Clean, audited consolidation of 3.7M rows paired with an enterprise-grade relational schema enforcing end-to-end data integrity.',
      },
      role: {
        es: 'Diseñador de Bases de Datos & T-SQL',
        en: 'Database Designer & T-SQL Developer',
      },
      metrics: [
        { value: '3.7M', label: { es: 'Registros consolidados', en: 'Records consolidated' } },
        { value: '12', label: { es: 'Tablas normalizadas', en: 'Normalized tables' } },
        { value: 'T-SQL', label: { es: 'Procedimientos y reglas', en: 'Stored procs & integrity' } },
      ],
      stack: ['SQL Server', 'T-SQL', 'Stored Procedures', 'Data Modeling', 'Data Dictionaries'],
      visualVariant: 'sql-svg',
      repoUrl: 'https://github.com/IgnisMT',
    },
    {
      slug: 'enterprise-dotnet-and-nutriai',
      category: 'fullstack',
      year: '2025',
      featured: true,
      icon: 'cpu',
      title: {
        es: 'Suite Empresarial .NET, NutriAI & Simulación Concurrente',
        en: 'Enterprise .NET Suite, NutriAI & Concurrent Simulation',
      },
      subtitle: {
        es: 'Desarrollo Full-Stack (.NET/Azure) · IA (NLP) · Concurrencia en Java',
        en: 'Full-Stack (.NET/Azure) · Applied NLP · Java Concurrency',
      },
      summary: {
        es: 'Ecosistema de aplicaciones en ASP.NET Core, C#, Azure y MongoDB (e-commerce con carrito y autenticación, app de farmacia y biblioteca digital), junto a NutriAI (asistente nutricional en Python adaptado a Costa Rica) y simulación ferroviaria concurrente en Java.',
        en: 'Enterprise ASP.NET Core, C#, Azure, and MongoDB applications (e-commerce with auth & cart, pharmacy app, digital library), alongside NutriAI (Costa Rica-adapted Python NLP assistant) and a real-time multithreaded Java railway simulator.',
      },
      challenge: {
        es: 'Dominar paradigmas distintos en entornos reales: aplicaciones web empresariales en la nube, procesamiento de lenguaje natural contextualizado a la gastronomía local y sincronización segura de hilos sin colisiones.',
        en: 'Spanning distinct engineering domains: cloud-backed enterprise web apps, localized natural language processing, and deterministic multithreaded synchronization without race conditions.',
      },
      architecture: {
        es: 'Backend en ASP.NET Core / C# integrado con Microsoft Azure y MongoDB; pipeline conversacional en Python con NLP para NutriAI; y arquitectura orientada a objetos con hilos y control de colisiones en tiempo real en Java.',
        en: 'ASP.NET Core / C# web services with Microsoft Azure and MongoDB; Python NLP pipeline for NutriAI; and OOP multithreaded collision-control engine in Java.',
      },
      impact: {
        es: 'Demuestra versatilidad real para integrarse a equipos .NET, Java o Python con bases sólidas en arquitectura orientada a objetos, nube y concurrencia.',
        en: 'Demonstrates strong adaptability across .NET, Java, and Python engineering teams with solid fundamentals in cloud apps, OOP, and concurrency.',
      },
      role: {
        es: 'Desarrollador Full-Stack & Sistemas',
        en: 'Full-Stack & Systems Developer',
      },
      metrics: [
        { value: '3 Apps', label: { es: 'E-commerce · Farmacia · Biblioteca', en: 'E-commerce · Pharmacy · Library' } },
        { value: 'NLP', label: { es: 'NutriAI adaptado a Costa Rica', en: 'NutriAI tailored to Costa Rica' } },
        { value: 'Threads', label: { es: 'Control ferroviario en tiempo real', en: 'Real-time collision control' } },
      ],
      stack: ['ASP.NET Core', 'C#', 'Microsoft Azure', 'MongoDB', 'Python (NLP)', 'Java Threads'],
      visualVariant: 'enterprise-svg',
      repoUrl: 'https://github.com/IgnisMT',
    },
  ] as ProjectItem[],

  stackDomains: [
    {
      id: 'web-languages',
      icon: 'code',
      title: { es: 'Lenguajes & Desarrollo Web Full-Stack', en: 'Languages & Full-Stack Web' },
      subtitle: { es: 'Construcción de aplicaciones modernas, tipadas y mantenibles', en: 'Modern, strongly typed, and maintainable web applications' },
      items: [
        { name: 'C# · .NET · ASP.NET Core', context: { es: 'Aplicaciones web empresariales y APIs REST', en: 'Enterprise web apps and REST APIs' }, core: true },
        { name: 'TypeScript · JavaScript · Node.js · Express', context: { es: 'Full-stack moderno, APIs REST y validación con Zod', en: 'Modern full-stack, REST APIs & Zod validation' }, core: true },
        { name: 'Astro · React · Vite · Tailwind CSS', context: { es: 'Sitios ultrarrápidos, islas interactivas y UI accesible', en: 'Ultra-fast sites, islands & accessible UI' }, core: true },
        { name: 'PHP · Vue · Angular · Bootstrap', context: { es: 'Desarrollo web multi-framework', en: 'Multi-framework web engineering' } },
        { name: 'Python · Java · C++', context: { es: 'Analítica, NLP, POO y concurrencia con hilos', en: 'Analytics, NLP, OOP & multithreading' } },
      ],
    },
    {
      id: 'data-databases',
      icon: 'database',
      title: { es: 'Bases de Datos & Ingeniería de Datos', en: 'Databases & Data Engineering' },
      subtitle: { es: 'Modelado relacional, volúmenes masivos y analítica en la nube', en: 'Relational modeling, high-volume SQL, and cloud analytics' },
      items: [
        { name: 'SQL Server · T-SQL', context: { es: '3.7M+ registros, cursores, SPs e integridad', en: '3.7M+ rows, cursors, stored procs & integrity' }, core: true },
        { name: 'PostgreSQL · MySQL · Oracle', context: { es: 'Diseño relacional normalizado y consultas', en: 'Normalized relational design & querying' }, core: true },
        { name: 'AWS (Glue · Athena · S3)', context: { es: 'Pipelines analíticos serverless y pyathena', en: 'Serverless analytics pipelines & pyathena' }, core: true },
        { name: 'MongoDB · Supabase · Firebase · Convex', context: { es: 'Persistencia documental y BaaS en tiempo real', en: 'Document stores & real-time BaaS' } },
        { name: 'Streamlit · Plotly · SQLite', context: { es: 'Tableros interactivos y exploración de datos', en: 'Interactive dashboards & data storytelling' } },
      ],
    },
    {
      id: 'security-cloud',
      icon: 'shield-check',
      title: { es: 'Seguridad, Redes & Plataformas Cloud', en: 'Security, Networking & Cloud' },
      subtitle: { es: 'Criterios de seguridad de la información desde el inicio', en: 'Information security applied from project inception' },
      items: [
        { name: 'Criptografía Aplicada', context: { es: 'ECC, RSA, ElGamal y AES-256 en capas', en: 'Layered ECC, RSA, ElGamal & AES-256' }, core: true },
        { name: 'Cloudflare Workers & Turnstile', context: { es: 'Protección antibots, rate-limit por IP y Edge', en: 'Anti-bot defense, IP rate-limiting & Edge' }, core: true },
        { name: 'Docker · Linux · CSP & Hardening', context: { es: 'Contenedores, Bash/PowerShell y cabeceras de seguridad', en: 'Containers, Bash/PowerShell & security headers' }, core: true },
        { name: 'Redes IPv4/IPv6 & Wireshark', context: { es: 'Enrutamiento, conmutación y análisis de tráfico', en: 'Routing, switching & packet analysis' } },
        { name: 'Microsoft Azure · Google Cloud', context: { es: 'Despliegue e integración de servicios cloud', en: 'Cloud service integration & deployment' } },
      ],
    },
    {
      id: 'qa-ops',
      icon: 'server',
      title: { es: 'QA, Monitoreo, Diseño & Metodologías', en: 'QA, Observability, Design & Workflows' },
      subtitle: { es: 'Pruebas automatizadas, telemetría y prototipado limpio', en: 'Automated testing, telemetry, and clean UI prototyping' },
      items: [
        { name: 'Playwright · Postman · QA Testing', context: { es: 'Pruebas E2E, validación de APIs y análisis de defectos', en: 'E2E automation, API testing & defect analysis' }, core: true },
        { name: 'Lighthouse & Accesibilidad WCAG', context: { es: 'Rendimiento, SEO técnico y movimiento reducido', en: 'Performance, technical SEO & reduced motion' }, core: true },
        { name: 'Prometheus & Grafana', context: { es: 'Métricas operativas y monitoreo de servicios', en: 'Operational metrics & service monitoring' } },
        { name: 'Figma & draw.io', context: { es: 'Prototipado de interfaces y diagramas de arquitectura', en: 'UI prototyping & architecture diagrams' } },
        { name: 'Scrum · Kanban · XP · Git / GitHub', context: { es: 'Jira, ClickUp, Visual Studio y documentación', en: 'Jira, ClickUp, Visual Studio & docs' } },
      ],
    },
  ] as StackDomain[],

  techMarquee: {
    rowLeft: [
      { id: 'astro', label: 'Astro' },
      { id: 'typescript', label: 'TypeScript' },
      { id: 'react', label: 'React' },
      { id: 'tailwind', label: 'Tailwind CSS' },
      { id: 'vite', label: 'Vite' },
      { id: 'dotnet', label: '.NET / ASP.NET' },
      { id: 'csharp', label: 'C#' },
      { id: 'nodejs', label: 'Node.js' },
      { id: 'express', label: 'Express' },
      { id: 'python', label: 'Python' },
      { id: 'java', label: 'Java' },
      { id: 'php', label: 'PHP' },
    ],
    rowRight: [
      { id: 'cloudflare', label: 'Cloudflare' },
      { id: 'aws', label: 'AWS Glue & Athena' },
      { id: 'azure', label: 'Microsoft Azure' },
      { id: 'docker', label: 'Docker' },
      { id: 'sqlserver', label: 'SQL Server' },
      { id: 'postgresql', label: 'PostgreSQL' },
      { id: 'mongodb', label: 'MongoDB' },
      { id: 'supabase', label: 'Supabase' },
      { id: 'playwright', label: 'Playwright' },
      { id: 'grafana', label: 'Grafana' },
      { id: 'prometheus', label: 'Prometheus' },
      { id: 'figma', label: 'Figma' },
      { id: 'linux', label: 'Linux' },
      { id: 'wireshark', label: 'Wireshark' },
    ],
  },

  experience: [
    {
      period: 'Sep — Nov 2026',
      yearMark: '2026',
      kind: 'work',
      icon: 'briefcase',
      role: {
        es: 'Practicante de Desarrollo Web · Experiencia Profesional I',
        en: 'Web Development Intern · Professional Internship I',
      },
      company: 'Prevent Medical LLC',
      location: { es: 'Boca Raton, Florida, EE. UU. (Remoto)', en: 'Boca Raton, Florida, USA (Remote)' },
      summary: {
        es: 'Construí, aseguré y documenté de principio a fin el sitio corporativo de esta distribuidora de equipo médico en Florida con Astro, Tailwind CSS y Cloudflare Workers.',
        en: 'Built, hardened, and documented the end-to-end corporate web site for a Florida medical equipment distributor using Astro, Tailwind CSS, and Cloudflare Workers.',
      },
      highlights: [
        {
          es: 'Formulario de contacto con validación cliente/servidor, límite de envíos por IP y Cloudflare Turnstile, sin campos clínicos para mantener el sitio fuera del alcance de HIPAA.',
          en: 'Built contact intake with shared client/server validation, IP rate-limiting, and Cloudflare Turnstile, intentionally excluding clinical fields to remain outside HIPAA scope.',
        },
        {
          es: 'Configuré CSP, cabeceras de seguridad, SEO técnico y accesibilidad incluyendo soporte para movimiento reducido.',
          en: 'Configured Content Security Policy (CSP), security headers, technical SEO, and accessibility including reduced-motion support.',
        },
        {
          es: 'Audité la ley HB 1421 de Florida contra fuentes oficiales, detectando dos errores en el material impreso del cliente, y completé el traspaso documentado (198 horas acreditadas).',
          en: 'Verified Florida HB 1421 against official sources—catching two errors in the client’s print materials—and delivered documented handoff (198 accredited hours).',
        },
      ],
      tags: ['Astro', 'Tailwind CSS', 'Cloudflare Workers', 'Turnstile', 'CSP', 'SEO'],
    },
    {
      period: 'May — Ago 2025',
      yearMark: '2025',
      kind: 'community',
      icon: 'heart-handshake',
      role: {
        es: 'Trabajo Comunal Universitario · Área de TI',
        en: 'University Community Service · IT Area',
      },
      company: 'Fundación DEHVI',
      location: { es: 'Costa Rica', en: 'Costa Rica' },
      summary: {
        es: 'Modernización tecnológica, digitalización documental e infraestructura inalámbrica con comunicación directa a usuarios sin perfil técnico (+150 horas acreditadas).',
        en: 'IT modernization, document digitization, and wireless networking while translating technical solutions clearly for non-technical staff (150+ accredited hours).',
      },
      highlights: [
        {
          es: 'Digitalicé más de 1.100 páginas de expedientes institucionales y estructuré el archivo digital para consulta ágil.',
          en: 'Digitized 1,100+ pages of institutional records and organized the resulting digital archive for quick lookup.',
        },
        {
          es: 'Instalé y configuré la infraestructura de red inalámbrica de la institución y modernicé los registros de RR. HH. de cinco centros de atención.',
          en: 'Installed and configured the institution’s wireless network infrastructure and modernized HR records across five care centers.',
        },
      ],
      tags: ['Redes Wi-Fi', 'Digitalización', 'Gestión de Datos', 'Soporte TI'],
    },
    {
      period: 'Sep 2023 — Abr 2027 (previsto)',
      yearMark: '2027',
      kind: 'education',
      icon: 'graduation-cap',
      role: {
        es: 'Bachillerato en Ingeniería Informática (97% completado)',
        en: 'B.Sc. in Computer Engineering (97% completed)',
      },
      company: 'Universidad Latinoamericana de Ciencia y Tecnología (ULACIT)',
      location: { es: 'San José, Costa Rica', en: 'San José, Costa Rica' },
      summary: {
        es: '39 de 40 cursos aprobados. Pendiente únicamente Experiencia Profesional II (enero a abril de 2027).',
        en: '39 of 40 courses completed. Only Professional Internship II remaining (January to April 2027).',
      },
      highlights: [
        {
          es: 'Cursos clave: Criptografía, Seguridad Informática y Protección de Datos, Inteligencia Artificial, Datos Masivos, Servicios Web y de Alta Disponibilidad, Redes con Enrutamiento y Conmutación, Programación Paralela y Distribuida.',
          en: 'Key coursework: Cryptography, InfoSec & Data Protection, Artificial Intelligence, Big Data, High-Availability Web Services, Routing & Switching Networks, Parallel & Distributed Programming.',
        },
        {
          es: 'Sólida base en Pruebas de QA, Ingeniería de Requerimientos, Metodologías Ágiles, Estructuras de Datos y Sistemas Operativos.',
          en: 'Strong grounding in Software QA Testing, Requirements Engineering, Agile Methodologies, Data Structures, and Operating Systems.',
        },
      ],
      tags: ['ULACIT', 'Criptografía', 'Datos Masivos', 'Redes', 'IA', 'QA'],
    },
    {
      period: 'Concluido Dic 2021',
      yearMark: 'C1',
      kind: 'education',
      icon: 'globe',
      role: {
        es: 'Programa de Inglés Profesional · Nivel C1',
        en: 'Professional English Program · C1 Level',
      },
      company: 'Intensa Language Institute & Wizard',
      location: { es: 'San José, Costa Rica', en: 'San José, Costa Rica' },
      summary: {
        es: 'Ruta continua de formación: Wizard (niveles W2 a W6) e Intensa Language Institute (49 semanas equivalentes a 810 horas de práctica oral).',
        en: 'Continuous mastery track across Wizard (W2–W6) and Intensa Language Institute (49 weeks / 810 hours of oral practice). Used daily for engineering documentation and remote US collaboration.',
      },
      highlights: [
        {
          es: 'Uso diario en documentación técnica, comunicación con supervisores remotos en EE. UU. y revisión de normativa oficial.',
          en: 'Used daily for technical documentation, remote US stakeholder collaboration, and official specification review.',
        },
      ],
      tags: ['Inglés C1', '810h Práctica Oral', 'Comunicación Técnica'],
    },
  ] as ExperienceItem[],

  certifications: [
    {
      issuer: 'Cisco Networking Academy',
      badgeLabel: { es: 'Insignias verificables en Credly', en: 'Credly Verified Badges' },
      items: [
        {
          title: 'Network Addressing and Basic Troubleshooting',
          date: { es: 'Abril 2025', en: 'April 2025' },
        },
        {
          title: 'Networking Basics',
          date: { es: 'Diciembre 2024', en: 'December 2024' },
        },
      ],
    },
    {
      issuer: 'LinkedIn Learning',
      badgeLabel: { es: 'Formación complementaria', en: 'Complementary Training' },
      items: [
        {
          title: 'Java Esencial & Learning Arduino: Interfacing with Hardware',
          date: { es: 'Marzo 2024', en: 'March 2024' },
        },
        {
          title: 'Programming Foundations: Discrete Mathematics',
          date: { es: 'Diciembre 2023', en: 'December 2023' },
        },
        {
          title: 'Gestión de proyectos simplificada',
          date: { es: 'Diciembre 2023', en: 'December 2023' },
        },
      ],
    },
  ] as CertificationGroup[],

  about: {
    title: {
      es: 'Ingeniería con rigor, seguridad desde el inicio y comunicación clara desde Costa Rica.',
      en: 'Security-first engineering and clear communication, built from Costa Rica.',
    },
    paragraphs: {
      es: [
        'Soy Michael José Tenorio Figueroa, estudiante de último cuatrimestre de Ingeniería Informática en ULACIT (97% completado, 39 de 40 cursos aprobados). Me enfoco en construir soluciones web, plataformas de datos y arquitectura segura donde cada decisión técnica esté bien documentada y verificada.',
        'En mi experiencia remota con Prevent Medical LLC en Florida llevé un sitio productivo de principio a fin con Astro y Cloudflare Workers, y en Fundación DEHVI aprendí a traducir decisiones técnicas complejas en soluciones claras para usuarios no técnicos. Con inglés C1 y horario CST (UTC-6), estoy listo para integrarme desde enero de 2027 en desarrollo de software, ingeniería de datos o seguridad de la información.',
      ],
      en: [
        'I am Michael José Tenorio Figueroa, a final-term Computer Engineering student at ULACIT (97% completed, 39 of 40 courses passed). I focus on building web software, data systems, and security-minded architectures where every engineering decision is documented and verified.',
        'During my remote internship with Prevent Medical LLC in Florida, I delivered a production Astro + Cloudflare Workers platform end to end, and through community service at Fundación DEHVI I honed communicating technical solutions clearly to non-technical teams. With C1 English and CST (UTC-6) alignment, I am ready starting January 2027 for software engineering, data, or information security roles.',
      ],
    },
    principles: [
      {
        code: '01',
        title: { es: 'Seguridad desde el inicio', en: 'Security from day one' },
        desc: {
          es: 'Validación cliente/servidor, CSP, protección antibots y criptografía bien aplicada — nunca como parche tardío.',
          en: 'Client/server validation, CSP, anti-bot controls, and applied cryptography built in — never bolted on late.',
        },
      },
      {
        code: '02',
        title: { es: 'Datos e integridad', en: 'Data integrity first' },
        desc: {
          es: 'Esquemas normalizados, diccionarios de datos claros y verificación contra fuentes oficiales antes de publicar.',
          en: 'Normalized schemas, clear data dictionaries, and source verification before anything ships.',
        },
      },
      {
        code: '03',
        title: { es: 'Puente técnico-humano', en: 'Clear technical bridge' },
        desc: {
          es: 'Código limpio, repositorios documentados y comunicación directa en español e inglés C1.',
          en: 'Clean code, documented repositories, and clear communication across Spanish and C1 English.',
        },
      },
    ],
    languages: [
      { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
      { name: { es: 'Inglés', en: 'English' }, level: { es: 'Nivel C1 (Intensa)', en: 'C1 Level (Intensa)' } },
    ],
  },
};
