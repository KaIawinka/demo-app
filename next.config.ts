import { existsSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

/** Folder with the installed packages: the site itself, or the toolkit, where several sites share them. */
const packages = [".", "../.."].map((folder) => path.resolve(folder)).find((folder) => existsSync(path.join(folder, "node_modules/next")));

const development = process.env.NODE_ENV === "development";

// Pages are prerendered, so scripts cannot carry a per-request nonce and 'unsafe-inline' stays for them.
// Nothing here shows text written by visitors. A site that does needs a nonce: see proxy.ts in the business recipe.
const policy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const headers = {
  "Content-Security-Policy": policy,
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  turbopack: { root: packages },
  images: { formats: ["image/avif", "image/webp"] },
  // Versions are kept up to date in the toolkit, `check` looks for known vulnerabilities.
  experimental: { inlineCss: true, agentUpgrade: false },
  headers: async () => [
    { source: "/(.*)", headers: Object.entries(headers).map(([key, value]) => ({ key, value })) },
  ],
};

export default config;
