#!/usr/bin/env node
/**
 * Runs after `next build` (as npm's postbuild step) and adds a Content-Security-Policy
 * <meta> tag to every exported HTML page.
 *
 * Next.js writes per-page inline scripts (the theme script and the RSC payload), so a single
 * header cannot allow them without 'unsafe-inline'. Instead, each page gets a policy listing
 * the SHA-256 hashes of exactly the inline scripts it contains, and nothing else can run.
 *
 * Directives that a <meta> tag cannot carry (frame-ancestors) are sent as headers from
 * public/_headers.
 */
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out", import.meta.url));
const MARKER = 'http-equiv="Content-Security-Policy"';

// Inline <script> elements without a src attribute.
const INLINE_SCRIPT = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g;

function htmlFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) htmlFiles(path, out);
    else if (name.endsWith(".html")) out.push(path);
  }
  return out;
}

function policy(hashes) {
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.map((h) => `'sha256-${h}'`).join(" ")}`.trim(),
    // Inline style attributes (progress bars) need this; styles cannot run code.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

let pages = 0;
let scripts = 0;
for (const file of htmlFiles(OUT)) {
  let html = readFileSync(file, "utf8");
  if (html.includes(MARKER)) continue; // already processed

  const hashes = new Set();
  for (const [, body] of html.matchAll(INLINE_SCRIPT)) {
    if (!body) continue;
    hashes.add(createHash("sha256").update(body, "utf8").digest("base64"));
  }

  const meta = `<meta ${MARKER} content="${policy([...hashes])}"/>`;
  // The policy only covers content after it, so it must be the first thing in <head>.
  const next = html.replace(/<head([^>]*)>/, `<head$1>${meta}`);
  if (next === html) throw new Error(`No <head> found in ${file}`);

  writeFileSync(file, next);
  pages += 1;
  scripts += hashes.size;
}

console.log(`CSP added to ${pages} pages (${scripts} inline scripts hashed).`);
