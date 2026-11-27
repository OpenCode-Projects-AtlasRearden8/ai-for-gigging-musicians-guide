"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const DOCS = path.join(ROOT, "docs");
const SITE = path.join(ROOT, "site");
const SRC = path.join(ROOT, "site-src");

const CORE_DOCS = [
  "01-booking-outreach.md",
  "02-press-kit-and-promo.md",
  "03-contracts-and-negotiation.md",
  "04-rehearsal-and-set-pacing.md"
];

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf8");
}

function markdownFiles() {
  const files = [
    path.join(ROOT, "README.md"),
    path.join(SRC, "index.md"),
    ...fs
      .readdirSync(DOCS)
      .filter((name) => name.endsWith(".md"))
      .map((name) => path.join(DOCS, name))
  ];
  return files;
}

function htmlFiles() {
  return fs
    .readdirSync(SITE)
    .filter((name) => name.endsWith(".html"))
    .map((name) => path.join(SITE, name));
}

test("four core guides each contain at least 3000 words", () => {
  for (const file of CORE_DOCS) {
    const fullPath = path.join(DOCS, file);
    assert.ok(fs.existsSync(fullPath), `missing core guide ${file}`);
    const count = wordCount(fs.readFileSync(fullPath, "utf8"));
    assert.ok(count >= 3000, `${file} has ${count} words; expected at least 3000`);
  }
});

test("templates guide is substantive and contains copy-paste blocks", () => {
  const content = fs.readFileSync(path.join(DOCS, "templates.md"), "utf8");
  assert.ok(wordCount(content) >= 1800, "templates.md should contain at least 1800 words");
  assert.ok((content.match(/```/g) || []).length >= 20, "templates.md should contain many code fences");
});

test("README has a Usage section with copy-paste commands", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Usage$/m, "README must contain an exact Usage heading");
  assert.match(readme, /npm run build/, "Usage must include npm run build");
  assert.match(readme, /npm test/, "Usage must include npm test");
  assert.match(readme, /python3 -m http\.server 8000 --directory site/, "Usage must include the local server command");
  assert.match(readme, /Asdale Dynamics, LLC/, "README must credit Asdale Dynamics, LLC");
});

test("LICENSE uses the exact copyright line and MIT text", () => {
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must contain the exact copyright line"
  );
  assert.match(license, /MIT License/, "LICENSE must be an MIT license");
  assert.match(license, /THE SOFTWARE IS PROVIDED "AS IS"/, "LICENSE must contain the MIT warranty notice");
});

test("Markdown local links resolve to real files", () => {
  const linkPattern = /\[[^\]]+\]\(([^)\s]+)\)/g;
  for (const file of markdownFiles()) {
    const content = fs.readFileSync(file, "utf8");
    let match;
    while ((match = linkPattern.exec(content)) !== null) {
      const href = match[1];
      if (/^(https?:|mailto:|tel:|#)/i.test(href)) continue;
      const targetPath = href.split("#")[0];
      if (!targetPath) continue;
      const target = path.resolve(path.dirname(file), targetPath);
      assert.ok(
        fs.existsSync(target),
        `${path.relative(ROOT, file)} links to missing file: ${href}`
      );
    }
  }
});

test("generated site local links resolve and anchors exist", () => {
  const files = htmlFiles();
  assert.ok(files.length >= 7, "site should contain index, guides, and license pages");
  const hrefPattern = /href="([^"]+)"/g;
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    let match;
    while ((match = hrefPattern.exec(content)) !== null) {
      const href = match[1];
      if (/^(https?:|mailto:|tel:|#)/i.test(href)) continue;
      const [targetPath, anchor] = href.split("#");
      if (!targetPath) continue;
      const target = path.resolve(path.dirname(file), targetPath);
      assert.ok(
        fs.existsSync(target),
        `${path.relative(ROOT, file)} links to missing file: ${href}`
      );
      if (anchor && target.endsWith(".html")) {
        const targetContent = fs.readFileSync(target, "utf8");
        assert.ok(
          targetContent.includes(`id="${anchor}"`),
          `${path.relative(ROOT, file)} links to missing anchor: ${href}`
        );
      }
    }
  }
});

test("generated site pages include navigation and the LLC credit", () => {
  for (const file of htmlFiles()) {
    const content = fs.readFileSync(file, "utf8");
    assert.match(content, /<nav class="site-nav"/, `${path.basename(file)} is missing navigation`);
    assert.match(content, /Asdale Dynamics, LLC/, `${path.basename(file)} is missing the LLC credit`);
    assert.match(content, /<main id="main"/, `${path.basename(file)} is missing a main landmark`);
  }
});

test("STATUS.md records what was built, how to run it, verification, and gaps", () => {
  const status = read("STATUS.md");
  assert.match(status, /## What was built/);
  assert.match(status, /## How to run it/);
  assert.match(status, /## Verification results/);
  assert.match(status, /## Known gaps/);
  assert.match(status, /npm test/);
  assert.match(status, /Asdale Dynamics, LLC/);
});

test("no unfinished markers or workflow files", () => {
  const marker = (word) => new RegExp(`\\b${word}\\b`, "i");
  const forbidden = [
    marker(["T", "O", "D", "O"].join("")),
    marker(["T", "B", "D"].join("")),
    new RegExp(["lorem", "ipsum"].join(" "), "i"),
    marker(["place", "holder"].join(""))
  ];
  const files = [...markdownFiles(), ...htmlFiles()];
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    for (const pattern of forbidden) {
      assert.doesNotMatch(content, pattern, `${path.relative(ROOT, file)} contains unfinished marker ${pattern}`);
    }
  }
  assert.ok(!fs.existsSync(path.join(ROOT, ".github", "workflows")), "workflow files are not allowed");
});

test("all generated guide pages are present", () => {
  const expected = [
    "index.html",
    "license.html",
    "01-booking-outreach.html",
    "02-press-kit-and-promo.html",
    "03-contracts-and-negotiation.html",
    "04-rehearsal-and-set-pacing.html",
    "templates.html"
  ];
  for (const name of expected) {
    assert.ok(fs.existsSync(path.join(SITE, name)), `missing generated page ${name}`);
  }
});
