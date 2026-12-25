#!/usr/bin/env node
/* Opens every built page in Chromium, on a phone and a desktop viewport, and
 * reports what is broken. Usage (from the repo root, after a build):
 *   node .claude/skills/verify/check-site.js [--only /phd/] [--dark] [--shots DIR] [--site DIR]
 * Files come from _site/ but are served under the production address, so
 * absolute links and redirects are tested too and the live site is never hit.
 * Exit code: 0 = ok, 1 = problems found, 2 = could not run. */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path");
let chromium;
try { ({ chromium } = require("playwright")); } catch (e) {
  console.error("Playwright is missing. Run: npm install --no-save playwright && npx playwright install chromium");
  process.exit(2);
}
const arg = (n) => { const i = process.argv.indexOf(n); return i < 0 ? null : process.argv[i + 1]; };
const ORIGIN = "https://le-martin.github.io";
const SITE = arg("--site") ? path.resolve(arg("--site")) : path.resolve(__dirname, "../../../_site");
const SHOTS = arg("--shots") || fs.mkdtempSync(path.join(os.tmpdir(), "verify-shots-"));
const DARK = process.argv.includes("--dark");
const VIEWS = { phone: { width: 390, height: 844 }, desktop: { width: 1280, height: 800 } };
const TYPES = { html: "text/html", css: "text/css", js: "text/javascript", json: "application/json", svg: "image/svg+xml",
  png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", ico: "image/x-icon",
  woff: "font/woff", woff2: "font/woff2", ttf: "font/ttf", pdf: "application/pdf", xml: "application/xml", txt: "text/plain" };

if (!fs.existsSync(path.join(SITE, "index.html"))) { console.error("No build in " + SITE + ". Build the site first."); process.exit(2); }
fs.mkdirSync(SHOTS, { recursive: true });

const isFile = (f) => fs.existsSync(f) && fs.statSync(f).isFile();
// Same lookup as GitHub Pages: exact file, folder index, then name.html
function resolve(pathname) {
  let p; try { p = decodeURIComponent(pathname); } catch (e) { return null; }
  const f = path.join(SITE, p);
  if (f !== SITE && !f.startsWith(SITE + path.sep)) return null;
  return [f, path.join(f, "index.html"), f + ".html"].find(isFile) || null;
}
function pages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) return pages(f);
    return e.name.endsWith(".html") ? ["/" + path.relative(SITE, f).split(path.sep).join("/").replace(/(^|\/)index\.html$/, "$1")] : [];
  });
}

(async () => {
  const only = arg("--only");
  const list = pages(SITE).filter((p) => !only || p === only).sort();
  if (!list.length) { console.error("No page matches " + only); process.exit(2); }
  const problems = new Set(), external = new Set(), popups = new Set(), links = new Map();
  const browser = await chromium.launch();

  async function visit(url, view) {
    const where = url + " [" + view + "]", bad = (m) => problems.add(where + " " + m);
    const ctx = await browser.newContext({ viewport: VIEWS[view], colorScheme: DARK ? "dark" : "light", serviceWorkers: "block" });
    try {
      const page = await ctx.newPage();
      await page.route(ORIGIN + "/**", (route) => {
        const u = new URL(route.request().url()), f = resolve(u.pathname);
        if (!f) { bad("missing file: " + u.pathname); return route.fulfill({ status: 404, contentType: "text/html", body: "404" }); }
        return route.fulfill({ status: 200, contentType: TYPES[path.extname(f).slice(1).toLowerCase()] || "application/octet-stream", body: fs.readFileSync(f) });
      });
      page.on("pageerror", (e) => bad("script error: " + e.message.split("\n")[0]));
      page.on("console", (m) => {
        // failed downloads are reported by the handlers above and below
        if (m.type() === "error" && !/Failed to load resource/.test(m.text())) bad("console error: " + m.text().slice(0, 200));
      });
      page.on("requestfailed", (r) => { const u = new URL(r.url()); if (u.origin !== ORIGIN && /^http/.test(u.protocol)) external.add(u.host); });
      await page.goto(ORIGIN + url, { waitUntil: "domcontentloaded", timeout: 20000 });
      await page.waitForLoadState("networkidle", { timeout: 6000 }).catch(() => {});
      // apps that draw themselves with a script can need longer than the network does
      await page.waitForFunction(() => document.body && document.body.innerText.trim(), null, { timeout: 8000 }).catch(() => {});
      // pictures further down load only on scrolling: load them now, or a broken one goes unnoticed
      await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = "eager"; }));
      await page.waitForFunction(() => [...document.images].every((i) => i.complete || !i.src.startsWith(location.origin)), null, { timeout: 8000 })
        .catch(() => bad("some pictures did not finish loading"));
      const r = await page.evaluate(() => {
        const de = document.documentElement, vw = de.clientWidth;
        const wide = [...document.querySelectorAll("body *")].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.right > vw + 1; })
          .filter((e) => { for (; e; e = e.parentElement) if (getComputedStyle(e).position === "fixed") return false; return true; }); // fixed boxes do not widen the page
        return {
          final: location.href, text: document.body.innerText.trim().length, title: document.title,
          over: de.scrollWidth - vw, culprit: wide.length ? wide[0].tagName.toLowerCase() + "." + [...wide[0].classList].join(".") : "",
          images: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.src.startsWith(location.origin)).map((i) => i.src),
          links: [...document.querySelectorAll("a[href]")].map((a) => a.href),
          ids: [...document.querySelectorAll("[id],a[name]")].map((e) => e.id || e.name),
        };
      });
      if (!r.text) bad("page is blank");
      if (!r.title) bad("page has no title");
      if (r.over > 1) bad("content is " + r.over + "px wider than the screen (" + r.culprit + ")");
      r.images.forEach((s) => bad("broken image: " + s));
      const here = r.final.split("#")[0];
      r.links.forEach((h) => {
        if (!h.startsWith(ORIGIN)) return;
        const [base, frag] = h.split("#");
        if (base === here && frag && !frag.startsWith("/") && !r.ids.includes(decodeURIComponent(frag))) popups.add(url + "#" + frag);
        if (!links.has(base)) links.set(base, url);
      });
      await page.screenshot({ path: path.join(SHOTS, (url.replace(/\W+/g, "_").replace(/^_|_$/g, "") || "home") + "-" + view + (DARK ? "-dark" : "") + ".png"), fullPage: true });
    } catch (e) { bad("could not be checked: " + e.message.split("\n")[0]); } finally { await ctx.close(); }
  }

  const jobs = list.flatMap((u) => Object.keys(VIEWS).map((v) => [u, v]));
  const total = jobs.length;
  await Promise.all(Array.from({ length: Math.min(4, os.cpus().length) }, async () => { let j; while ((j = jobs.shift())) await visit(...j); }));
  await browser.close();
  // /learn-german/... routes are handled inside that app (see the redirect in 404.html)
  links.forEach((from, h) => { if (!new URL(h).pathname.startsWith("/learn-german/") && !resolve(new URL(h).pathname)) problems.add(from + " links to a missing page: " + new URL(h).pathname); });

  console.log(list.length + " pages, " + total + " views, " + links.size + " internal links checked. Screenshots: " + SHOTS);
  if (external.size) console.log("Note, other sites that did not load (not counted as problems): " + [...external].join(", "));
  if (popups.size) console.log("Note, links to a section that is not on the page (fine if a script opens a popup): " + [...popups].join(", "));
  if (problems.size) { console.log(problems.size + " problem(s):\n  " + [...problems].sort().join("\n  ")); process.exit(1); }
  console.log("No problems found.");
})().catch((e) => { console.error(e); process.exit(2); });
