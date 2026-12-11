import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const MEDIUM_FEED_URL = "https://medium.com/feed/@maniramezan";
const INCLUDED_POST_SLUGS = new Set([
  "writing-reliable-tests-in-ios-e87cdbe2a10c",
  "manual-code-signing-59dbdbc0543c"
]);

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentOutputDir = path.join(repoRoot, "src", "content", "blogs");
const authoredContentDir = path.join(contentOutputDir, "authored");
const reviewedContentDir = path.join(contentOutputDir, "reviewed");
const generatedDir = path.join(repoRoot, "src", "generated");
const generatedJsonPath = path.join(generatedDir, "blog-posts.json");
const publicDir = path.join(repoRoot, "public");
const sitemapPath = path.join(publicDir, "sitemap.xml");
const SITE_URL = "https://maniramezan.com";

const mediumImages = {
  "1*fZW0jhUBp7A6RVzMROJZmg.png": [1018, 962, "Finder context menu with Show Package Contents selected for an Xcode project."],
  "1*4Nk1n75B89l_380kxJqtLw.png": [1024, 1055, "The PBXProject section of project.pbxproj, including TargetAttributes and the list of targets."],
  "1*gS1ontnjr-iCpcwagkcgJw.png": [1024, 1055, "The same target identifier appears in TargetAttributes and in the list of targets."],
  "1*OQo8Z9dtlRWkn4MGZYx4Kw.png": [906, 616, "The first target has ProvisioningStyle set to Automatic. The second target is missing that setting."],
  "1*8YWaVOdFa5xBF0taRhd8vA.png": [716, 500, "Both targets now have ProvisioningStyle set to Automatic."],
  "1*cDvTnxFidg2zibenbx29FQ.png": [502, 502, "Unit tests form the wide base, integration tests are in the middle, and functional tests are at the top."],
  "1*yvFcZUaE4b1xgWpWviwv9A.gif": [720, 1280, "A person tries to open an umbrella.", "Show umbrella animation"],
  "1*yya33ccwUgvzgkqFQlm69g.gif": [480, 264, "A bolt and latch on a door illustrate the difference between testing parts and testing how they fit together.", "Show door latch animation"],
  "1*PIcSLKip06eGTTGAvEnXFw.jpeg": [363, 570, "Owl meme captioned ‘It works on my machine, but we’re not shipping your machine.’"],
  "1*p-K1j479vJqi_IPEHVpwxA.png": [1024, 552, "Xcode’s scheme editor shows Execute in parallel and Randomize execution order in the test target options."],
  "1*eu1KPqeFrxdqf1rJMwz3GA.png": [1024, 370, "Xcode Run arguments include a UserDefaults override for ShouldShowInitialAnimation."],
  "1*b50JCT7dFuKSEP_-fsrwDA.png": [1024, 421, "The Test scheme lists its own launch arguments and environment variables."],
};

function slugify(value) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function getFirstMatch(input, pattern) {
  const match = input.match(pattern);
  return match ? match[1] : "";
}

function stripTags(input) {
  return input
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<\/?[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripMarkdown(input) {
  return input
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/[*_~]/g, "")
    .replace(/^[-+*]\s+/gm, "")
    .replace(/^\d+\.\s+/gm, "")
    .replace(/\n{2,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toArray(value) {
  if (Array.isArray(value)) {
    return value.map(String).map((item) => item.trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

function normalizePublishedAt(value) {
  if (!value) return null;
  return value instanceof Date ? value.toISOString() : String(value);
}

// Cut at a word boundary so excerpts never end mid-word.
function excerptFromText(text, maxLength = 220) {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.—–-]+$/, "")}…`;
}

function excerptFromMarkdown(markdown) {
  return excerptFromText(stripMarkdown(markdown));
}

async function readOptionalFile(filePath) {
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return null;
  }
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "manman-website-blog-sync" }
  });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${url}`);
  }
  return response.text();
}

// Only files at the top level of src/content/blogs are bundled by the app, so
// drafts under authored/ and reviewed/ never ship. Clear last run's output first.
async function cleanContentDir() {
  await mkdir(contentOutputDir, { recursive: true });
  const entries = await readdir(contentOutputDir);
  await Promise.all(
    entries
      .filter((entry) => entry.endsWith(".html") || entry.endsWith(".md"))
      .map((entry) => unlink(path.join(contentOutputDir, entry)))
  );
}

async function parseLocalMarkdownPosts() {
  await mkdir(authoredContentDir, { recursive: true });
  await mkdir(reviewedContentDir, { recursive: true });

  const entries = await readdir(authoredContentDir);
  const markdownEntries = entries.filter((entry) => entry.endsWith(".md") && !entry.startsWith("_"));

  const posts = [];

  for (const entry of markdownEntries) {
    const authoredRaw = await readFile(path.join(authoredContentDir, entry), "utf8");
    const authoredDoc = matter(authoredRaw);
    const reviewedRaw = await readOptionalFile(path.join(reviewedContentDir, entry));
    const reviewedDoc = reviewedRaw ? matter(reviewedRaw) : null;
    const requestedVersion = String(authoredDoc.data.publishVersion || "authored").toLowerCase();
    const publishVersion = requestedVersion === "reviewed" && reviewedDoc ? "reviewed" : "authored";
    const selectedDoc = publishVersion === "reviewed" ? reviewedDoc : authoredDoc;
    const selectedData = {
      ...authoredDoc.data,
      ...(publishVersion === "reviewed" ? reviewedDoc?.data ?? {} : {})
    };

    if (selectedData.published === false) {
      continue;
    }

    const slug = slugify(selectedData.slug || entry.replace(/\.md$/i, ""));
    const title = String(selectedData.title || "").trim();

    if (!title) {
      throw new Error(`Local blog post '${entry}' is missing a title in frontmatter.`);
    }

    posts.push({
      id: `post-${slug}`,
      slug,
      title,
      excerpt: String(selectedData.excerpt || excerptFromMarkdown(selectedDoc.content)),
      topic: String(selectedData.topic || "iOS"),
      tags: toArray(selectedData.tags),
      url: `/blog/${slug}`,
      publishedAt: normalizePublishedAt(selectedData.publishedAt),
      contentType: "markdown",
      contentFile: `${slug}.md`,
      publishVersion,
      markdownContent: selectedDoc.content.trim()
    });
  }

  return posts;
}

function cleanMediumHtml(html, slug) {
  let output = html.replace(/\u00a0/g, " ").trim();

  // Remove Medium tracking pixel.
  output = output.replace(/<img[^>]+medium\.com\/_\/stat[^>]*>/gi, "");
  output = output.replace(/<img\b[^>]*\bsrc="(https:\/\/cdn-images-1\.medium\.com\/[^"]+)"[^>]*>/gi, (image, src) => {
    const filename = src.split("/").at(-1);
    const metadata = mediumImages[filename];
    if (!metadata) return image;

    const [width, height, alt, animationLabel] = metadata;
    const accessibleImage = `<img src="${src}" width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async" />`;
    return animationLabel
      ? `<details class="article-demo"><summary>${animationLabel}</summary>${accessibleImage}</details>`
      : accessibleImage;
  });

  if (slug === "writing-reliable-tests-in-ios-e87cdbe2a10c") {
    // Remove off-site intro line so the post reads cleanly in-site.
    output = output.replace(/^<p><em>Original blog post[\s\S]*?<\/p>/i, "");
  }

  if (slug === "manual-code-signing-59dbdbc0543c") {
    // Fix a few obvious wording/typo artifacts from feed content.
    output = output
      .replace("e.i Enterprise and App Store", "e.g. Enterprise and App Store")
      .replace("looks like something like:", "looks like this:")
      .replace("Atuomatic / Manual", "Automatic / Manual")
      .replace("we’re intersted in is named", "we’re interested in is named")
      .replace("https://developer.apple.com/legacy/library/documentation/Darwin/Reference/ManPages/man1/xcodebuild.1.html", "https://developer.apple.com/documentation/xcode/xcode-command-line-tool-reference");
  }

  return output.trim();
}

// Map each included slug to its topic label.
// Update this when adding new posts via INCLUDED_POST_SLUGS.
const SLUG_TOPICS = {
  "writing-reliable-tests-in-ios-e87cdbe2a10c": "Testing",
  "manual-code-signing-59dbdbc0543c": "Tooling"
};

function parseMediumPosts(feedXml) {
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
  const items = [...feedXml.matchAll(itemRegex)];

  return items
    .map((itemBlock) => {
      const block = itemBlock[1];
      const title = getFirstMatch(block, /<title><!\[CDATA\[(.*?)\]\]><\/title>/i);
      const link = getFirstMatch(block, /<link>(.*?)<\/link>/i);
      const pubDate = getFirstMatch(block, /<pubDate>(.*?)<\/pubDate>/i);
      const encodedHtml =
        getFirstMatch(block, /<content:encoded><!\[CDATA\[([\s\S]*?)\]\]><\/content:encoded>/i) ||
        getFirstMatch(block, /<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/i);

      if (!title || !link || !encodedHtml) {
        return null;
      }

      const slug = slugify(
        link
          .replace(/\?.*$/, "")
          .split("/")
          .filter(Boolean)
          .at(-1) || title
      );

      if (!INCLUDED_POST_SLUGS.has(slug)) {
        return null;
      }

      const cleanedHtml = cleanMediumHtml(encodedHtml, slug);
      const excerpt = excerptFromText(stripTags(cleanedHtml));

      return {
        id: `post-${slug}`,
        slug,
        title,
        excerpt,
        topic: SLUG_TOPICS[slug] ?? "iOS",
        url: `/blog/${slug}`,
        publishedAt: pubDate || null,
        contentType: "html",
        contentFile: `${slug}.html`,
        htmlContent: cleanedHtml
      };
    })
    .filter(Boolean)
    .sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0));
}

async function buildMediumPosts() {
  const feedXml = await fetchText(MEDIUM_FEED_URL);
  return parseMediumPosts(feedXml);
}

async function buildPosts() {
  const [localPosts, mediumPosts] = await Promise.all([
    parseLocalMarkdownPosts(),
    buildMediumPosts()
  ]);

  const postsBySlug = new Map(mediumPosts.map((post) => [post.slug, post]));
  for (const post of localPosts) {
    postsBySlug.set(post.slug, post);
  }

  return [...postsBySlug.values()].sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0));
}

async function writeOutput(posts) {
  await mkdir(generatedDir, { recursive: true });
  const output = {
    generatedAt: new Date().toISOString(),
    posts
  };
  await writeFile(generatedJsonPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");
}

async function writeSitemap(posts) {
  const staticRoutes = ["/", "/blogs", "/talks", "/resume"].map((route) => ({ route }));
  const postRoutes = posts.map((post) => ({
    route: post.url,
    lastmod: post.publishedAt ? new Date(post.publishedAt).toISOString().slice(0, 10) : null
  }));
  const urls = [...staticRoutes, ...postRoutes]
    .map(({ route, lastmod }) =>
      `  <url><loc>${SITE_URL}${route}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await mkdir(publicDir, { recursive: true });
  await writeFile(sitemapPath, xml, "utf8");
}

async function loadExistingOutput() {
  try {
    const existing = await readFile(generatedJsonPath, "utf8");
    return JSON.parse(existing);
  } catch {
    return null;
  }
}

async function main() {
  try {
    const posts = await buildPosts();
    await cleanContentDir();
    for (const post of posts) {
      const body = post.contentType === "html" ? post.htmlContent : post.markdownContent;
      await writeFile(path.join(contentOutputDir, post.contentFile), body || "", "utf8");
      delete post.htmlContent;
      delete post.markdownContent;
    }
    await writeOutput(posts);
    await writeSitemap(posts);
    console.log(`Synced ${posts.length} complete posts.`);
  } catch (error) {
    const existing = await loadExistingOutput();
    if (existing) {
      console.warn("Blog sync failed; using existing generated content.");
      console.warn(String(error));
      process.exit(0);
    }

    await writeOutput([]);
    console.warn("Blog sync failed; generated an empty fallback blog dataset.");
    console.warn(String(error));
    process.exit(0);
  }
}

await main();
