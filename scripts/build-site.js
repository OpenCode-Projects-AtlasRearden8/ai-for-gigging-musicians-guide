#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const DOCS_DIR = path.join(ROOT, "docs");
const SITE_DIR = path.join(ROOT, "site");
const SRC_DIR = path.join(ROOT, "site-src");

const SITE_TITLE = "AI for Gigging Musicians";
const TAGLINE = "Plain-English AI help for local cover bands and wedding musicians";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function rewriteHref(href) {
  if (/^(https?:|mailto:|tel:|#)/i.test(href)) return href;
  const [rawPath, rawAnchor] = href.split("#");
  let target = rawPath;

  if (target === "../LICENSE" || target === "LICENSE") {
    target = "license.html";
  } else if (target.startsWith("../docs/")) {
    target = target.replace(/^\.\.\/docs\//, "");
    if (target.endsWith(".md")) target = target.replace(/\.md$/, ".html");
  } else if (target.endsWith(".md")) {
    const base = path.basename(target);
    target = base === "README.md" ? "index.html" : base.replace(/\.md$/, ".html");
  }

  return target + (rawAnchor ? `#${rawAnchor}` : "");
}

function inlineMarkdown(text) {
  let value = escapeHtml(text);
  value = value.replace(/`([^`]+)`/g, "<code>$1</code>");
  value = value.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label, href) => {
    return `<a href="${escapeHtml(rewriteHref(href))}">${label}</a>`;
  });
  value = value.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  value = value.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  return value;
}

function renderListItem(item) {
  let value = inlineMarkdown(item);
  value = value.replace(/^\[ \]\s*/, '<span class="checkbox" aria-hidden="true">[ ]</span> ');
  value = value.replace(/^\[x\]\s*/i, '<span class="checkbox" aria-hidden="true">[x]</span> ');
  return value;
}

function markdownToHtml(markdown) {
  const lines = String(markdown).replace(/\r\n/g, "\n").split("\n");
  const output = [];
  const usedIds = new Map();
  let paragraph = [];
  let list = null;
  let quote = [];
  let code = null;

  function uniqueId(text) {
    const base = slugify(text) || "section";
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  }

  function flushParagraph() {
    if (paragraph.length) {
      output.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
  }

  function flushList() {
    if (!list) return;
    const tag = list.type;
    output.push(`<${tag}>`);
    for (const item of list.items) {
      output.push(`<li>${renderListItem(item)}</li>`);
    }
    output.push(`</${tag}>`);
    list = null;
  }

  function flushQuote() {
    if (!quote.length) return;
    output.push("<blockquote>");
    for (const line of quote) {
      output.push(`<p>${inlineMarkdown(line)}</p>`);
    }
    output.push("</blockquote>");
    quote = [];
  }

  function flushAll() {
    flushParagraph();
    flushList();
    flushQuote();
  }

  for (const line of lines) {
    if (code) {
      if (/^```/.test(line)) {
        output.push(`<pre><code>${escapeHtml(code.lines.join("\n"))}</code></pre>`);
        code = null;
      } else {
        code.lines.push(line);
      }
      continue;
    }

    if (/^```/.test(line)) {
      flushAll();
      code = { language: line.slice(3).trim(), lines: [] };
      continue;
    }

    if (/^\s*$/.test(line)) {
      flushAll();
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushAll();
      const level = heading[1].length;
      const text = heading[2].trim();
      output.push(`<h${level} id="${uniqueId(text)}">${inlineMarkdown(text)}</h${level}>`);
      continue;
    }

    if (/^>\s?/.test(line)) {
      flushParagraph();
      flushList();
      quote.push(line.replace(/^>\s?/, ""));
      continue;
    }

    const unordered = line.match(/^\s*[-*]\s+(.*)$/);
    if (unordered) {
      flushParagraph();
      flushQuote();
      if (!list || list.type !== "ul") {
        flushList();
        list = { type: "ul", items: [] };
      }
      list.items.push(unordered[1]);
      continue;
    }

    const ordered = line.match(/^\s*\d+\.\s+(.*)$/);
    if (ordered) {
      flushParagraph();
      flushQuote();
      if (!list || list.type !== "ol") {
        flushList();
        list = { type: "ol", items: [] };
      }
      list.items.push(ordered[1]);
      continue;
    }

    if (/^---+$/.test(line)) {
      flushAll();
      output.push("<hr>");
      continue;
    }

    flushList();
    flushQuote();
    paragraph.push(line.trim());
  }

  flushAll();
  if (code) {
    output.push(`<pre><code>${escapeHtml(code.lines.join("\n"))}</code></pre>`);
  }
  return output.join("\n");
}

function firstHeading(markdown) {
  const match = String(markdown).match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : SITE_TITLE;
}

function pageLayout({ title, body, pages, currentSlug }) {
  const pageTitle = title === SITE_TITLE ? SITE_TITLE : `${title} | ${SITE_TITLE}`;
  const nav = [
    { slug: "index", href: "index.html", label: "Home" },
    ...pages.map((page) => ({ slug: page.slug, href: `${page.slug}.html`, label: page.navLabel })),
    { slug: "license", href: "license.html", label: "License" }
  ];

  const navHtml = nav
    .map((item) => {
      const active = item.slug === currentSlug ? ' aria-current="page"' : "";
      return `<a href="${item.href}"${active}>${escapeHtml(item.label)}</a>`;
    })
    .join("\n        ");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(TAGLINE)}. Booking emails, press kits, contract questions, rehearsal plans, and set pacing with AI that keeps your voice.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <div class="brand">
        <a href="index.html" class="brand-link">${escapeHtml(SITE_TITLE)}</a>
        <p class="tagline">${escapeHtml(TAGLINE)}</p>
      </div>
      <nav class="site-nav" aria-label="Main navigation">
        ${navHtml}
      </nav>
    </div>
  </header>
  <main id="main" class="wrap">
${body}
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <p>A project by <strong>Asdale Dynamics, LLC</strong>. Licensed under the <a href="license.html">MIT License</a>.</p>
      <p class="small">No accounts, no API keys, no subscriptions, and no AI-generated music. Your band, your voice, your call.</p>
    </div>
  </footer>
</body>
</html>
`;
}

const NAV_LABELS = {
  "01-booking-outreach": "Booking",
  "02-press-kit-and-promo": "Press Kit",
  "03-contracts-and-negotiation": "Contracts",
  "04-rehearsal-and-set-pacing": "Rehearsal & Pacing",
  templates: "Templates"
};

function readPages() {
  const files = fs
    .readdirSync(DOCS_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort();

  return files.map((file) => {
    const markdown = fs.readFileSync(path.join(DOCS_DIR, file), "utf8");
    const slug = file.replace(/\.md$/, "");
    const title = firstHeading(markdown);
    const navLabel = NAV_LABELS[slug] || title;
    return { file, markdown, slug, title, navLabel };
  });
}

function main() {
  fs.mkdirSync(SITE_DIR, { recursive: true });

  const pages = readPages();
  for (const page of pages) {
    const body = `<article class="guide">\n${markdownToHtml(page.markdown)}\n</article>`;
    const html = pageLayout({
      title: page.title,
      body,
      pages,
      currentSlug: page.slug
    });
    fs.writeFileSync(path.join(SITE_DIR, `${page.slug}.html`), html);
  }

  const indexSource = fs.readFileSync(path.join(SRC_DIR, "index.md"), "utf8");
  const indexHtml = pageLayout({
    title: firstHeading(indexSource),
    body: `<article class="guide">\n${markdownToHtml(indexSource)}\n</article>`,
    pages,
    currentSlug: "index"
  });
  fs.writeFileSync(path.join(SITE_DIR, "index.html"), indexHtml);

  const license = fs.readFileSync(path.join(ROOT, "LICENSE"), "utf8");
  const licenseHtml = pageLayout({
    title: "MIT License",
    body: `<article class="guide">\n<h1 id="mit-license">MIT License</h1>\n<pre class="license-text"><code>${escapeHtml(license)}</code></pre>\n</article>`,
    pages,
    currentSlug: "license"
  });
  fs.writeFileSync(path.join(SITE_DIR, "license.html"), licenseHtml);

  fs.copyFileSync(path.join(SRC_DIR, "style.css"), path.join(SITE_DIR, "style.css"));

  console.log(`Built ${pages.length + 2} pages in ${path.relative(ROOT, SITE_DIR)}/`);
}

main();
