// Per-route <head> metadata and structured data, shared by the app (client-side
// navigation) and scripts/prerender.mjs (static HTML per route, so crawlers and
// social cards that don't run JavaScript still see the right tags).
// Keep this module free of Vite-only imports so Node can load it directly.
import { profile, resumeEducation } from "./data/profile.js";

export const siteUrl = "https://maniramezan.com";
export const siteName = "Mani Ramezan";
export const ogImage = `${siteUrl}/og-image.png`;

const homeDescription =
  "Mani Ramezan is a staff mobile engineer, Capital One tech lead, and Arjang Consulting founder, writing on iOS and Android architecture, testing, and tooling.";

// Search results show roughly 155 characters; cut longer text at a word boundary.
export function truncateDescription(text, maxLength = 155) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  const cut = clean.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.—–-]+$/, "")}…`;
}

export const pageMeta = {
  "/": {
    title: `${siteName} — Staff Mobile Engineer & Tech Lead`,
    description: homeDescription,
    schema: "profile"
  },
  "/blogs": {
    title: `Writing | ${siteName}`,
    description: "Posts by Mani Ramezan on iOS testing, architecture, code signing, and developer tooling."
  },
  "/talks": {
    title: `Talks | ${siteName}`,
    description:
      "Talks by Mani Ramezan on Swift modularization, reliable iOS tests, Xcode tooling, and release automation."
  },
  "/resume": {
    title: `Resume | ${siteName}`,
    description:
      "Mani Ramezan’s resume and projects, including mobile engineering leadership, open-source developer tooling, App Store Connect and Google Play MCPs, and Jot.",
    schema: "profile"
  }
};

export const notFoundMeta = {
  title: `Page not found | ${siteName}`,
  description: homeDescription,
  noindex: true
};

export function postMeta(post) {
  return {
    title: `${post.title} | ${siteName}`,
    description: truncateDescription(post.excerpt),
    type: "article",
    headline: post.title,
    publishedAt: post.publishedAt ? new Date(post.publishedAt).toISOString() : null
  };
}

export function canonicalUrl(path) {
  return path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
}

// One Person entity, referenced by @id from every page, so search engines connect
// this site with the same person's LinkedIn, GitHub, Medium, and other profiles.
const personId = `${siteUrl}/#person`;
const person = {
  "@type": "Person",
  "@id": personId,
  name: profile.name,
  url: `${siteUrl}/`,
  jobTitle: ["Tech Lead", "Founder"],
  worksFor: [
    { "@type": "Organization", name: "Capital One", url: "https://www.capitalone.com" },
    { "@type": "Organization", name: "Arjang Consulting", url: "https://arjang.consulting" }
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location.locality,
    addressRegion: profile.location.region,
    addressCountry: profile.location.country
  },
  alumniOf: resumeEducation.map(({ school }) => ({ "@type": "CollegeOrUniversity", name: school })),
  description: homeDescription,
  knowsAbout: [
    "iOS development",
    "Swift",
    "Mobile architecture",
    "Test automation",
    "CI/CD",
    "Android development",
    "Kotlin Multiplatform",
    "Developer tooling",
    "Model Context Protocol",
    "AI-assisted development"
  ],
  sameAs: Object.values(profile.links)
};

function structuredData(path, meta) {
  const url = canonicalUrl(path);
  if (meta.type === "article") {
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: meta.headline,
      description: meta.description,
      url,
      mainEntityOfPage: url,
      image: ogImage,
      ...(meta.publishedAt ? { datePublished: meta.publishedAt, dateModified: meta.publishedAt } : {}),
      author: { "@type": "Person", "@id": personId, name: profile.name, url: `${siteUrl}/` },
      publisher: { "@id": personId }
    };
  }
  if (meta.schema === "profile") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "ProfilePage", "@id": `${url}#page`, url, name: meta.title, mainEntity: { "@id": personId } },
        person,
        ...(path === "/"
          ? [{ "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: siteName, publisher: { "@id": personId } }]
          : [])
      ]
    };
  }
  if (meta.noindex) return null;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url,
    name: meta.title,
    description: meta.description,
    author: { "@id": personId }
  };
}

// JSON inside <script> must not be able to close the tag early.
const serializeJsonLd = data => JSON.stringify(data).replace(/</g, "\\u003c");

const escapeAttribute = value => String(value)
  .replace(/&/g, "&amp;")
  .replace(/"/g, "&quot;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;");

// Static markup for the page-meta block in index.html. The client keeps the same
// tags in sync through usePageMeta in App.jsx.
export function renderMetaTags(path, meta) {
  const title = escapeAttribute(meta.title);
  const description = escapeAttribute(meta.description);
  const url = canonicalUrl(path);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${meta.type ?? "website"}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`
  ];
  if (meta.publishedAt) {
    tags.push(`<meta property="article:published_time" content="${meta.publishedAt}" />`);
  }
  if (meta.noindex) {
    tags.push(`<meta name="robots" content="noindex" />`);
  }
  const jsonLd = structuredData(path, meta);
  if (jsonLd) {
    tags.push(`<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`);
  }
  return ["<!-- page-meta:start -->", ...tags, "<!-- page-meta:end -->"].join("\n    ");
}
