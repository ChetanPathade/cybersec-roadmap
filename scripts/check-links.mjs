#!/usr/bin/env node
/**
 * Checks every external link the site publishes.
 *
 *   npm run check-links            # all links in data/*.json and src/**
 *   npm run check-links -- --only=youtube
 *   npm run check-links -- --json  # also writes link-report.json
 *
 * Exit code 1 when any link is definitely broken (404/410, DNS failure, removed YouTube video).
 * Sites that block automated clients (403/429/503 from known hosts) are reported as
 * "needs a manual look" rather than failures, because they work in a browser.
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const args = new Set(process.argv.slice(2));
const only = [...args].find((a) => a.startsWith("--only="))?.split("=")[1];
const CONCURRENCY = 12;
const TIMEOUT_MS = 20000;
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";

// Hosts known to reject automated requests even though the page is live.
const BOT_BLOCKERS = [
  "tryhackme.com", "cloudflare.com", "medium.com", "glassdoor.com", "csrc.nist.gov", "iso.org",
  "kroll.com", "akamai.com", "mitre.org", "splunk.com", "bls.gov", "arcx.io", "adsecurity.org",
  "media.defense.gov", "zeropointsecurity.co.uk", "udemy.com", "linkedin.com", "instagram.com",
];

function collectFiles(dir, exts, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) collectFiles(path, exts, out);
    else if (exts.includes(extname(name))) out.push(path);
  }
  return out;
}

function collectUrls() {
  const files = [
    ...collectFiles(join(ROOT, "data"), [".json"]),
    ...collectFiles(join(ROOT, "src"), [".ts", ".tsx"]),
  ];
  const urls = new Map(); // url -> Set(files)
  const pattern = /https?:\/\/[^\s"'`<>)\\]+/g;
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    for (const match of text.matchAll(pattern)) {
      const url = match[0].replace(/[.,;]+$/, "");
      // Skip templates, placeholders and non-page URLs.
      if (url.includes("${") || /your[-_](username|handle|profile)/i.test(url)) continue;
      if (/^https?:\/\/(localhost|127\.0\.0\.1|example\.com|www\.w3\.org)/.test(url)) continue;
      if (!urls.has(url)) urls.set(url, new Set());
      urls.get(url).add(file.replace(ROOT, ""));
    }
  }
  return urls;
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9" },
      ...options,
    });
  } finally {
    clearTimeout(timer);
  }
}

const isYouTubeVideo = (url) => /youtube\.com\/(watch|playlist)|youtu\.be\//.test(url);
const isYouTubeChannel = (url) => /youtube\.com\/(@|channel\/|c\/)/.test(url);
const isBlocker = (url) => BOT_BLOCKERS.some((h) => new URL(url).hostname.endsWith(h));

async function check(url) {
  try {
    if (isYouTubeVideo(url)) {
      // oEmbed returns 404/400/401 for removed or private videos, which a plain GET cannot see.
      const res = await fetchWithTimeout(
        `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`
      );
      if (res.ok) {
        const data = await res.json();
        return { status: "ok", code: 200, note: `${data.title} — ${data.author_name}` };
      }
      return { status: "broken", code: res.status, note: "video removed, private or unembeddable" };
    }

    let res = await fetchWithTimeout(url, { method: "GET" });
    if (res.status === 429) {
      await new Promise((r) => setTimeout(r, 3000));
      res = await fetchWithTimeout(url, { method: "GET" });
    }
    if (res.ok) {
      if (isYouTubeChannel(url)) {
        const html = await res.text();
        const title = html.match(/<meta property="og:title" content="([^"]*)"/)?.[1];
        return { status: "ok", code: res.status, note: title ? `channel: ${title}` : undefined };
      }
      const moved = res.url !== url && new URL(res.url).hostname !== new URL(url).hostname;
      return { status: "ok", code: res.status, note: moved ? `redirects to ${res.url}` : undefined };
    }
    if ([404, 410].includes(res.status)) return { status: "broken", code: res.status };
    if (isBlocker(url) || [401, 403, 429, 503].includes(res.status)) {
      return { status: "manual", code: res.status, note: "blocked automated check; open in a browser" };
    }
    return { status: "broken", code: res.status };
  } catch (error) {
    const reason = error.name === "AbortError" ? "timeout" : error.cause?.code ?? error.message;
    // Timeouts are often transient; DNS failures mean the site is gone.
    const status = /ENOTFOUND|EAI_AGAIN/.test(String(reason)) ? "broken" : "manual";
    return { status, code: 0, note: reason };
  }
}

async function main() {
  let urls = [...collectUrls().entries()];
  if (only === "youtube") urls = urls.filter(([u]) => /youtube\.com|youtu\.be/.test(u));
  if (only === "github") urls = urls.filter(([u]) => u.includes("github.com"));
  console.log(`Checking ${urls.length} unique links…`);

  const results = [];
  let index = 0;
  async function worker() {
    while (index < urls.length) {
      const [url, files] = urls[index++];
      const result = await check(url);
      results.push({ url, files: [...files], ...result });
      if (results.length % 50 === 0) console.log(`  ${results.length}/${urls.length}`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const broken = results.filter((r) => r.status === "broken");
  const manual = results.filter((r) => r.status === "manual");
  const moved = results.filter((r) => r.note?.startsWith("redirects to"));

  const print = (title, rows) => {
    if (!rows.length) return;
    console.log(`\n${title} (${rows.length})`);
    for (const r of rows.sort((a, b) => a.url.localeCompare(b.url))) {
      console.log(`  [${r.code || "—"}] ${r.url}${r.note ? `  (${r.note})` : ""}`);
      console.log(`        in ${r.files.join(", ")}`);
    }
  };
  print("BROKEN — fix these", broken);
  print("Needs a manual look (blocked or timed out)", manual);
  print("Redirects to another site (consider updating)", moved);
  console.log(
    `\n${results.length - broken.length - manual.length} ok · ${manual.length} manual · ${broken.length} broken`
  );

  if (args.has("--json")) {
    writeFileSync(join(ROOT, "link-report.json"), JSON.stringify(results, null, 2));
    console.log("Wrote link-report.json");
  }
  process.exit(broken.length ? 1 : 0);
}

main();
