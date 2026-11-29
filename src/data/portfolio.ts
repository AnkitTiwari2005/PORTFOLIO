export type TextSegment =
  | string
  | {
      label: string;
      url: string;
    }
  | {
      code: string;
    };

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "codepen"
  | "instagram"
  | "x"
  | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface RelatedLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  period: string;
  ariaPeriod: string;
  role: string;
  company: string;
  url: string;
  previousRoles?: string[];
  description: string;
  links?: RelatedLink[];
  technologies: string[];
}

export interface ResumeLink {
  label: string;
  url: string;
}

export interface ProjectStat {
  label: string;
  ariaLabel: string;
  url: string;
  icon: "star" | "download";
}

export interface ProjectItem {
  title: string;
  url: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  stat?: ProjectStat;
  links?: RelatedLink[];
  technologies: string[];
}

export interface TechStackGroup {
  category: string;
  items: string[];
}

export interface PortfolioConfig {
  site: {
    name: string;
    role: string;
    tagline: string;
    metadataTitle: string;
    metadataDescription: string;
  };
  nav: NavItem[];
  socials: SocialLink[];
  about: TextSegment[][];
  experience: ExperienceItem[];
  resume?: ResumeLink;
  projects: ProjectItem[];
  stack: TechStackGroup[];
  footer: TextSegment[];
}

/**
 * Single configuration file for your portfolio.
 * Projects are ordered from strongest flagship platforms to practical utilities.
 */
export const portfolioConfig: PortfolioConfig = {
  site: {
    name: "Ankit Kumar Tiwari",
    role: "Full Stack Developer",
    tagline:
      "I ship production web, mobile, and real-time systems solo, end to end.",
    metadataTitle: "Ankit Kumar Tiwari",
    metadataDescription:
      "Ankit Kumar Tiwari is a full-stack developer shipping production web, mobile, and real-time platforms across React, Next.js, Node.js, and PostgreSQL.",
  },

  nav: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "stack", label: "Stack" },
  ],

  socials: [
    {
      platform: "github",
      label: "GitHub",
      url: "https://github.com/AnkitTiwari2005",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ankit-k-tiwari",
    },
    {
      platform: "email",
      label: "Email",
      url: "mailto:ankitt6.2005@gmail.com",
    },
  ],

  about: [
    [
      "I’m a full-stack developer who ships production software solo, end to end — owning everything from frontend architecture and REST APIs to PostgreSQL/Supabase schemas, payment verification, and cloud deployment.",
    ],
    [
      "Currently, I serve as Founding Engineer & CTO at ",
      { label: "OneMint.in", url: "https://www.onemint.com/" },
      ", a personal-finance and knowledge platform I built from scratch and grew to 150,000+ users and 250,000+ views within its first 50 days with zero paid promotion. In parallel, I’ve served as the sole Full Stack Developer Intern across a five-product portfolio at ",
      {
        label: "Houserve",
        url: "https://play.google.com/store/apps/details?id=com.houserve.app",
      },
      ", shipping web, Google Play, and SaaS platforms including ",
      { label: "Boys@Work", url: "https://boysatwork.in/" },
      ", ",
      { label: "Shudhham", url: "https://shudhham.in/" },
      ", and ",
      {
        label: "Tech@Work",
        url: "https://play.google.com/store/apps/details?id=com.techatwork.app",
      },
      ".",
    ],
    [
      "I’m pursuing a B.E. in Computer Science & Engineering at Chandigarh University (2023–2027), where I lead the 800+ member Computer Society of India (CSI-CUSB) chapter — organizing 15+ hackathons and workshops and mentoring 30+ developers.",
    ],
  ],

  experience: [
    {
      period: "May 2026 — Present",
      ariaPeriod: "May 2026 to Present",
      role: "Founding Engineer & CTO",
      company: "OneMint.in",
      url: "https://www.onemint.com/",
      description:
        "Architected and built a Next.js 16 and TypeScript personal-finance and health content platform end-to-end across frontend, backend, Supabase/Postgres schema, and RBAC multi-tenant infrastructure. Migrated from Vercel to a self-hosted Hostinger deployment with GitHub CI/CD, built an automated GA4 → LLM → Brevo newsletter pipeline, and scaled to 150,000+ users and 250,000+ views in 50 days.",
      technologies: [
        "Next.js 16",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Typesense",
        "AWS S3",
      ],
    },
    {
      period: "Feb 2026 — Present",
      ariaPeriod: "Feb 2026 to Present",
      role: "Full Stack Developer Intern",
      company: "Houserve",
      url: "https://play.google.com/store/apps/details?id=com.houserve.app",
      description:
        "Sole engineer across a five-product portfolio spanning web, Google Play (Capacitor), and SaaS — owning requirements through post-launch support and independent SEO (#1 Google rankings within 10–12 days) with zero critical bugs. Built OmniAdmin, a unified admin console bridging three isolated Supabase projects with server-only role-based access.",
      links: [
        {
          label: "Houserve (Google Play)",
          url: "https://play.google.com/store/apps/details?id=com.houserve.app",
        },
        {
          label: "Tech@Work (Google Play)",
          url: "https://play.google.com/store/apps/details?id=com.techatwork.app",
        },
        { label: "Boys@Work", url: "https://boysatwork.in/" },
        { label: "Shudhham", url: "https://shudhham.in/" },
      ],
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Capacitor",
        "Supabase",
        "Razorpay",
      ],
    },
    {
      period: "Sep 2025 — Present",
      ariaPeriod: "Sep 2025 to Present",
      role: "President",
      company: "Computer Society of India (CSI-CUSB)",
      url: "https://www.linkedin.com/in/ankit-k-tiwari",
      description:
        "Elected to lead an 800+ member technical society and 60-member core team at Chandigarh University after two years as Technical Executive. Organized 15+ hackathons and workshops generating 3,000+ registrations, secured institutional sponsorships from SMG Electric Scooters and Unstop, and mentored 30+ student developers.",
      technologies: ["Leadership", "Hackathons", "Mentorship", "Community"],
    },
    {
      period: "Jun — Jul 2026",
      ariaPeriod: "June to July 2026",
      role: "Information Technology Intern",
      company: "SMG Electric Scooters Ltd",
      url: "https://www.linkedin.com/in/ankit-k-tiwari",
      description:
        "Selected for a competitive internship cohort at the EV manufacturer in Hoshiarpur, Punjab, supporting cross-functional IT initiatives under tight delivery deadlines.",
      technologies: ["IT Systems", "Operations", "Cross-Functional Delivery"],
    },
  ],

  resume: {
    label: "View Full Résumé",
    url: "/resume.pdf",
  },

  // Ordered from best to average by production scale, architectural depth, and UI polish.
  projects: [
    {
      title: "OneMint — Knowledge & Personal Finance Platform",
      url: "https://www.onemint.com/",
      description:
        "Flagship personal-finance, technology, and health publication featuring live Indian market tickers, interactive tools and calculators, Typesense search, Recharts visualizations, and an automated GA4-to-LLM newsletter pipeline. Reached 150,000+ users and 250,000+ views in 50 days with zero paid promotion.",
      image: {
        src: "/images/projects/onemint.png",
        alt: "Screenshot of OneMint live editorial and market ticker homepage",
      },
      technologies: [
        "Next.js 16",
        "TypeScript",
        "Supabase",
        "Typesense",
        "AWS S3",
        "Recharts",
      ],
    },
    {
      title: "Param Darshan — Live Vedic Pooja & Astrology Platform",
      url: "https://paramdarshan.com/",
      description:
        "Real-time devotional broadcast infrastructure engineered for two-way HD interactive pooja streams over LiveKit WebRTC SFU, an atomic Sacred Coin economy with Razorpay billing, Vedic Kundli calculations with PDF export, bilingual Hindi/English support, and DPDP Act 2023 compliance.",
      image: {
        src: "/images/projects/paramdarshan.png",
        alt: "Screenshot of Param Darshan live Vedic pooja and astrology platform",
      },
      technologies: [
        "Next.js 14",
        "NestJS",
        "LiveKit WebRTC",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "Razorpay",
      ],
    },
    {
      title: "OUTSYD — Construction Cost & BOQ Estimator",
      url: "https://outsyd-three.vercel.app/",
      description:
        "Parametric bottom-up Bill of Quantities (BOQ) engine calibrated against CPWD DSR 2024 across 18 building categories and 43+ Indian cities, featuring IS 1200 wall quantity surveys, client-ready PDF/Excel exports, Auth.js v5 authentication, and Playwright E2E coverage.",
      image: {
        src: "/images/projects/outsyd.png",
        alt: "Screenshot of OUTSYD construction cost and BOQ estimator interface",
      },
      links: [
        {
          label: "GitHub",
          url: "https://github.com/AnkitTiwari2005/OutSyd",
        },
      ],
      technologies: [
        "Next.js 16",
        "TypeScript",
        "Drizzle ORM",
        "PostgreSQL",
        "Upstash Redis",
        "Playwright",
      ],
    },
    {
      title: "Houserve — Home Services Android App",
      url: "https://play.google.com/store/apps/details?id=com.houserve.app",
      description:
        "Live production Android app on Google Play for booking verified Delhi NCR home services, featuring multi-method Supabase auth (email, phone OTP, Google OAuth), address-first booking, server-authorized Razorpay Orders with HMAC-SHA256 verification, native UPI deep-link interception inside the Capacitor Android WebView, and Brevo order emails.",
      image: {
        src: "/images/projects/houserve.png",
        alt: "Preview of Houserve Google Play Android app UI screens",
      },
      links: [
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.houserve.app",
        },
      ],
      technologies: [
        "React 19",
        "TypeScript",
        "Capacitor",
        "Supabase",
        "Razorpay",
        "Zustand",
      ],
    },
    {
      title: "Tidara — 15-Min Home Services Mobile App",
      url: "https://drive.google.com/file/d/1x22UVrjrvFr3_ZrG6Iz-23-3_76uDBB1/view?usp=drivesdk",
      description:
        "Native React Native and Expo mobile app for express 15-minute home services built on a Zero-Secret Client Architecture with Supabase RLS and Edge Functions. Features passwordless WhatsApp OTP and order updates via Whatsy, Razorpay and in-app wallet cashback payments, Tidara Pass memberships, and recurring booking schedules.",
      image: {
        src: "/images/projects/tidara.png",
        alt: "Preview of Tidara native React Native home services mobile app",
      },
      links: [
        {
          label: "Android APK (Drive)",
          url: "https://drive.google.com/file/d/1x22UVrjrvFr3_ZrG6Iz-23-3_76uDBB1/view?usp=drivesdk",
        },
      ],
      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Supabase",
        "Razorpay",
        "Zustand",
      ],
    },
    {
      title: "Portex — On-Demand Freight & City Logistics",
      url: "https://portex-logistics.vercel.app/",
      description:
        "Full-stack freight and intra-city delivery platform with Leaflet/OpenStreetMap multi-stop route polylines, dynamic city tariff pricing, printable PDFKit GST invoices, live GPS order tracking, a driver partner portal, and an operations dispatch console.",
      image: {
        src: "/images/projects/portex.png",
        alt: "Screenshot of Portex freight and city logistics booking interface",
      },
      links: [
        {
          label: "GitHub",
          url: "https://github.com/AnkitTiwari2005/Porter",
        },
      ],
      technologies: [
        "React 18",
        "Express",
        "PostgreSQL (Neon)",
        "Leaflet",
        "Tailwind CSS",
        "Vitest",
      ],
    },
    {
      title: "WEFOOTBALLIN' — Pickup Football Community Platform",
      url: "https://wefootballin-azure.vercel.app/",
      description:
        "High-contrast dark sports community platform for Delhi NCR floodlit 5v5, 7v7, and 9v9 games and tournaments, featuring a keyboard-first command palette, Lenis smooth scrolling, slide-over registration and pass drawers, and an interactive penalty shootout mini-game.",
      image: {
        src: "/images/projects/wefootballin.png",
        alt: "Screenshot of WEFOOTBALLIN' floodlit pickup football homepage",
      },
      technologies: [
        "Next.js 14",
        "TypeScript",
        "Framer Motion",
        "Lenis",
        "Tailwind CSS",
      ],
    },
    {
      title: "Shudhham — Natural Wellness & Ayurveda Storefront",
      url: "https://shudhham.in/",
      description:
        "Modern Ayurvedic apothecary and e-commerce storefront offering botanical remedies, Panchakarma and naturopathy treatment guides, persistent shopping cart, saved customer addresses via Supabase, Stripe checkout, and transactional emails with Resend.",
      image: {
        src: "/images/projects/shudhham.png",
        alt: "Screenshot of Shudhham Ayurvedic and natural wellness storefront",
      },
      technologies: [
        "Next.js 14",
        "TypeScript",
        "Supabase",
        "Stripe",
        "Resend",
      ],
    },
    {
      title: "Boys@Work — Delhi NCR Home Services Marketplace",
      url: "https://boysatwork.in/",
      description:
        "Multi-surface local services marketplace for plumbing, electrical, AC repair, carpentry, and painting across Delhi NCR, uniting a React web storefront, an Expo React Native mobile companion app, Express/Drizzle APIs, and WhatsApp dispatch flows.",
      image: {
        src: "/images/projects/boysatwork.png",
        alt: "Screenshot of Boys@Work Delhi NCR home services marketplace",
      },
      technologies: [
        "React",
        "Vite",
        "React Native (Expo)",
        "Express",
        "PostgreSQL",
        "Tailwind CSS",
      ],
    },
    {
      title: "Tech@Work — AI Digital Transformation Android App",
      url: "https://play.google.com/store/apps/details?id=com.techatwork.app",
      description:
        "Live Android showcase and consultation app on Google Play for Tech@Work’s AI automation and custom software services, engineered natively for mobile with React, TypeScript, Vite, Capacitor, Tailwind CSS, and Framer Motion — featuring engineering case studies and direct WhatsApp, email, and call inquiry workflows.",
      image: {
        src: "/images/projects/techatwork.png",
        alt: "Preview of TechAtWork Google Play Android app UI screens",
      },
      links: [
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.techatwork.app",
        },
      ],
      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "Capacitor",
        "Tailwind CSS",
        "Framer Motion",
      ],
    },
  ],

  stack: [
    {
      category: "Languages",
      items: [
        "C",
        "C++",
        "Java",
        "Python",
        "JavaScript (ES6+)",
        "TypeScript",
        "SQL",
      ],
    },
    {
      category: "Frontend",
      items: [
        "React.js",
        "Next.js",
        "Vite",
        "Tailwind CSS",
        "Framer Motion",
        "Zustand",
        "Radix UI",
        "Recharts",
      ],
    },
    {
      category: "Backend & Data",
      items: [
        "Node.js",
        "Express.js",
        "NestJS",
        "PostgreSQL",
        "Supabase",
        "Firebase",
        "Prisma",
        "Drizzle ORM",
        "Redis",
        "REST APIs",
        "Edge Functions",
      ],
    },
    {
      category: "Mobile & Cloud",
      items: [
        "React Native",
        "Expo",
        "Capacitor",
        "Cloudflare R2",
        "Vercel",
        "Netlify",
        "Razorpay",
        "Stripe",
        "Typesense",
        "LiveKit",
        "Playwright",
      ],
    },
    {
      category: "AI & ML",
      items: [
        "OpenAI API",
        "Gemini API",
        "Prompt Engineering",
        "scikit-learn",
        "pandas",
        "NumPy",
      ],
    },
  ],

  footer: [
    "Built with ",
    { label: "Next.js", url: "https://nextjs.org/" },
    " and ",
    { label: "Tailwind CSS", url: "https://tailwindcss.com/" },
    ", deployed on ",
    { label: "Vercel", url: "https://vercel.com/" },
    ", and set in the ",
    { label: "Inter", url: "https://rsms.me/inter/" },
    " typeface.",
  ],
};
