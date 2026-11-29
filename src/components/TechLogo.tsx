import {
  siC,
  siCapacitor,
  siCloudflare,
  siCplusplus,
  siDrizzle,
  siExpo,
  siExpress,
  siFirebase,
  siFramer,
  siGooglegemini,
  siJavascript,
  siLeaflet,
  siLivekit,
  siNestjs,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPostgresql,
  siPrisma,
  siPython,
  siRadixui,
  siRazorpay,
  siReact,
  siRedis,
  siResend,
  siScikitlearn,
  siSqlite,
  siStripe,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siUpstash,
  siVercel,
  siVite,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

interface TechLogoDef {
  path: string;
  color: string;
  strokeOnly?: boolean;
}

function fromSimpleIcon(icon: SimpleIcon, colorOverride?: string): TechLogoDef {
  return {
    path: icon.path,
    color: colorOverride ?? `#${icon.hex}`,
  };
}

const TECH_LOGOS: Record<string, TechLogoDef> = {
  c: fromSimpleIcon(siC),
  "c++": fromSimpleIcon(siCplusplus, "#659ad2"),
  java: fromSimpleIcon(siOpenjdk, "#f89820"),
  python: fromSimpleIcon(siPython, "#4b8bbe"),
  javascript: fromSimpleIcon(siJavascript),
  typescript: fromSimpleIcon(siTypescript, "#388bfd"),
  sql: {
    path: "M12 3C7.03 3 3 4.79 3 7v10c0 2.21 4.03 4 9 4s9-1.79 9-4V7c0-2.21-4.03-4-9-4zm0 2c4.12 0 7 1.33 7 2s-2.88 2-7 2-7-1.33-7-2 2.88-2 7-2zm0 14c-4.12 0-7-1.33-7-2v-2.46c1.66.92 4.18 1.46 7 1.46s5.34-.54 7-1.46V17c0 .67-2.88 2-7 2zm0-5c-4.12 0-7-1.33-7-2V9.54C6.66 10.46 9.18 11 12 11s5.34-.54 7-1.46V12c0 .67-2.88 2-7 2z",
    color: "#38bdf8",
  },
  react: fromSimpleIcon(siReact),
  "react native": fromSimpleIcon(siReact),
  nextjs: fromSimpleIcon(siNextdotjs, "#f8fafc"),
  vite: fromSimpleIcon(siVite, "#a78bfa"),
  "tailwind css": fromSimpleIcon(siTailwindcss),
  "framer motion": fromSimpleIcon(siFramer, "#60a5fa"),
  zustand: {
    path: "M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7zm-2.5 8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM9 21h6v1.5a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5V21z",
    color: "#f59e0b",
  },
  "radix ui": fromSimpleIcon(siRadixui, "#e2e8f0"),
  recharts: {
    path: "M4 19h16v2H4v-2zm1-3h3V9H5v7zm5 0h3V4h-3v12zm5 0h3v-5h-3v5z",
    color: "#22d3ee",
  },
  lenis: {
    path: "M3 15c3.5-6 6.5-6 9 0s5.5 6 9 0",
    color: "#a3e635",
    strokeOnly: true,
  },
  nodejs: fromSimpleIcon(siNodedotjs, "#68a063"),
  express: fromSimpleIcon(siExpress, "#e2e8f0"),
  nestjs: fromSimpleIcon(siNestjs),
  postgresql: fromSimpleIcon(siPostgresql, "#60a5fa"),
  supabase: fromSimpleIcon(siSupabase),
  firebase: fromSimpleIcon(siFirebase, "#ffca28"),
  prisma: fromSimpleIcon(siPrisma, "#818cf8"),
  drizzle: fromSimpleIcon(siDrizzle),
  redis: fromSimpleIcon(siRedis),
  sqlite: fromSimpleIcon(siSqlite, "#60a5fa"),
  "rest apis": {
    path: "M8.7 16.3 4.4 12l4.3-4.3 1.4 1.4L7.2 12l2.9 2.9-1.4 1.4zm6.6 0-1.4-1.4 2.9-2.9-2.9-2.9 1.4-1.4 4.3 4.3-4.3 4.3zM13.2 5l-2.4 14h-2l2.4-14h2z",
    color: "#5eead4",
  },
  "edge functions": {
    path: "M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2z",
    color: "#38bdf8",
  },
  capacitor: fromSimpleIcon(siCapacitor),
  expo: fromSimpleIcon(siExpo, "#e2e8f0"),
  cloudflare: fromSimpleIcon(siCloudflare),
  vercel: fromSimpleIcon(siVercel, "#f8fafc"),
  netlify: fromSimpleIcon(siNetlify, "#20c6b7"),
  razorpay: fromSimpleIcon(siRazorpay, "#60a5fa"),
  stripe: fromSimpleIcon(siStripe, "#818cf8"),
  resend: fromSimpleIcon(siResend, "#f8fafc"),
  typesense: {
    path: "M10.5 3a7.5 7.5 0 1 0 4.65 13.38l4.74 4.73 1.42-1.42-4.73-4.74A7.5 7.5 0 0 0 10.5 3zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm.7 2.2-2.7 3.8h2l-.7 3.8 2.7-3.8h-2l.7-3.8z",
    color: "#f472b6",
  },
  "aws s3": {
    path: "M5 5.5 12 2l7 3.5v13L12 22l-7-3.5v-13zm7-1.26L7.35 6.57 12 8.9l4.65-2.33L12 4.24zM7 8.63v8.49l4 2v-8.5l-4-1.99zm6 2v8.49l4-2V8.63l-4 2z",
    color: "#fb923c",
  },
  livekit: fromSimpleIcon(siLivekit, "#38bdf8"),
  playwright: {
    path: "M4 5.5C4 4.67 4.67 4 5.5 4h6c.83 0 1.5.67 1.5 1.5v4.2c0 3.04-2.01 5.66-4.5 6.3C6.01 15.36 4 12.74 4 9.7V5.5zm7 4.5c0-.83.67-1.5 1.5-1.5h6c.83 0 1.5.67 1.5 1.5v4.2c0 3.04-2.01 5.66-4.5 6.3-2.49-.64-4.5-3.26-4.5-6.3V10z",
    color: "#4ade80",
  },
  vitest: fromSimpleIcon(siVitest),
  leaflet: fromSimpleIcon(siLeaflet, "#4ade80"),
  upstash: fromSimpleIcon(siUpstash),
  openai: {
    path: "M12 2.25c1.54 0 2.95.67 3.92 1.78a4.76 4.76 0 0 1 5.27 4.02c.25 1.46-.14 2.96-1.06 4.13a4.76 4.76 0 0 1-1.35 6.46 4.82 4.82 0 0 1-4.18.77A4.77 4.77 0 0 1 12 21.75c-1.54 0-2.95-.67-3.92-1.78a4.76 4.76 0 0 1-5.27-4.02 4.76 4.76 0 0 1 1.06-4.13 4.76 4.76 0 0 1 1.35-6.46 4.82 4.82 0 0 1 4.18-.77A4.77 4.77 0 0 1 12 2.25zm0 5.5a4.25 4.25 0 1 0 0 8.5 4.25 4.25 0 0 0 0-8.5z",
    color: "#10b981",
  },
  gemini: fromSimpleIcon(siGooglegemini, "#60a5fa"),
  "prompt engineering": {
    path: "M12 2 13.9 8.1 20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2zm7 13 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z",
    color: "#c084fc",
  },
  "scikit-learn": fromSimpleIcon(siScikitlearn),
  pandas: fromSimpleIcon(siPandas, "#a78bfa"),
  numpy: fromSimpleIcon(siNumpy, "#4dabcf"),
};

const ALIAS_RULES: Array<[RegExp, string]> = [
  [/^next\.?js/, "nextjs"],
  [/^react\.?js$/, "react"],
  [/^react native/, "react native"],
  [/^react\b/, "react"],
  [/^javascript/, "javascript"],
  [/^typescript/, "typescript"],
  [/^node\.?js/, "nodejs"],
  [/^express/, "express"],
  [/^nest\.?js/, "nestjs"],
  [/^postgresql/, "postgresql"],
  [/^drizzle/, "drizzle"],
  [/^upstash/, "upstash"],
  [/^cloudflare/, "cloudflare"],
  [/^livekit/, "livekit"],
  [/^openai/, "openai"],
  [/^gemini/, "gemini"],
  [/^tailwind/, "tailwind css"],
  [/^framer/, "framer motion"],
  [/^aws/, "aws s3"],
];

function resolveTechLogo(name: string): TechLogoDef | null {
  const normalized = name.trim().toLowerCase();
  if (TECH_LOGOS[normalized]) {
    return TECH_LOGOS[normalized];
  }

  for (const [pattern, key] of ALIAS_RULES) {
    if (pattern.test(normalized)) {
      return TECH_LOGOS[key] ?? null;
    }
  }

  return null;
}

export function TechLogo({
  name,
  colored = false,
  className = "h-3.5 w-3.5 shrink-0",
}: {
  name: string;
  colored?: boolean;
  className?: string;
}) {
  const logo = resolveTechLogo(name);
  if (!logo) return null;

  const resolvedColor = colored ? logo.color : "currentColor";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={logo.strokeOnly ? "none" : resolvedColor}
      stroke={logo.strokeOnly ? resolvedColor : undefined}
      strokeWidth={logo.strokeOnly ? 2.2 : undefined}
      strokeLinecap={logo.strokeOnly ? "round" : undefined}
      className={className}
      aria-hidden="true"
    >
      <path d={logo.path} />
    </svg>
  );
}
