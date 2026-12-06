// Data integrity tests. Run with `npm test` (Node's built-in test runner, no dependencies).
// They catch the mistakes a contributor is most likely to make when editing data/*.json.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const load = (name) => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), "utf8"));

const subdomains = load("subdomains");
const resources = load("resources");
const tools = load("tools");
const certifications = load("certifications");
const channels = load("channels");
const learningPaths = load("learningPaths");
const cheatsheets = load("cheatsheets");
const interview = load("interview");

const slugs = new Set(subdomains.map((d) => d.slug));
const LEVELS = ["beginner", "intermediate", "advanced"];

function assertUniqueIds(items, label, key = "id") {
  const seen = new Set();
  for (const item of items) {
    assert.ok(item[key], `${label}: an entry is missing "${key}"`);
    assert.ok(!seen.has(item[key]), `${label}: duplicate ${key} "${item[key]}"`);
    seen.add(item[key]);
  }
}

// Sites that only serve plain http. Add to this list only after checking https really fails.
const HTTP_ONLY = new Set(["http://flaws.cloud/", "http://flaws2.cloud/"]);

function assertHttpsUrl(url, where) {
  if (!HTTP_ONLY.has(url)) assert.match(url, /^https:\/\//, `${where}: URL must use https: ${url}`);
  assert.doesNotThrow(() => new URL(url), `${where}: invalid URL ${url}`);
}

test("ids are unique in every collection", () => {
  assertUniqueIds(subdomains, "subdomains", "slug");
  assertUniqueIds(resources, "resources");
  assertUniqueIds(tools, "tools");
  assertUniqueIds(certifications, "certifications");
  assertUniqueIds(channels, "channels");
  assertUniqueIds(cheatsheets, "cheatsheets");
  assertUniqueIds(interview, "interview");
});

test("resources point at a real track and level, over https", () => {
  for (const r of resources) {
    assert.ok(slugs.has(r.subDomain), `${r.id}: unknown subDomain "${r.subDomain}"`);
    assert.ok(LEVELS.includes(r.skillLevel), `${r.id}: unknown skillLevel "${r.skillLevel}"`);
    assert.ok(r.title?.trim(), `${r.id}: missing title`);
    assertHttpsUrl(r.url, r.id);
  }
});

test("every track has resources at every level", () => {
  for (const slug of slugs) {
    for (const level of LEVELS) {
      const count = resources.filter((r) => r.subDomain === slug && r.skillLevel === level).length;
      assert.ok(count >= 3, `${slug}/${level}: only ${count} resource(s)`);
    }
  }
});

test("tools, certifications and channels reference real tracks", () => {
  for (const t of tools) {
    for (const s of t.subDomains) assert.ok(slugs.has(s), `${t.id}: unknown subDomain "${s}"`);
    assertHttpsUrl(t.url, t.id);
  }
  for (const c of certifications) {
    for (const s of c.subDomains) assert.ok(slugs.has(s), `${c.id}: unknown subDomain "${s}"`);
  }
  for (const ch of channels) {
    assert.ok(slugs.has(ch.subDomain), `${ch.id}: unknown subDomain "${ch.subDomain}"`);
    assertHttpsUrl(ch.url, ch.id);
  }
});

test("subdomain relatedDomains point at real tracks", () => {
  for (const d of subdomains) {
    for (const r of d.relatedDomains ?? []) assert.ok(slugs.has(r), `${d.slug}: unknown related "${r}"`);
  }
});

test("Start-here learning paths only use resources from their own track and level", () => {
  const byId = new Map(resources.map((r) => [r.id, r]));
  for (const [slug, levels] of Object.entries(learningPaths)) {
    assert.ok(slugs.has(slug), `learningPaths: unknown track "${slug}"`);
    for (const [level, path] of Object.entries(levels)) {
      assert.ok(LEVELS.includes(level), `${slug}: unknown level "${level}"`);
      for (const step of path.steps) {
        const r = byId.get(step.resourceId);
        assert.ok(r, `${slug}/${level}: unknown resource "${step.resourceId}"`);
        assert.equal(r.subDomain, slug, `${slug}/${level}: ${r.id} belongs to ${r.subDomain}`);
        assert.equal(r.skillLevel, level, `${slug}/${level}: ${r.id} is ${r.skillLevel}`);
      }
    }
  }
});

test("cheat sheets follow the format the parser expects", () => {
  const HEADER = /^[A-Z][A-Z0-9 /():\-.,&#+_*]+$/;
  const SEP = "─".repeat(45);
  for (const s of cheatsheets) {
    assert.ok(slugs.has(s.subdomain) || s.subdomain === "general", `${s.id}: unknown subdomain`);
    assert.match(s.lastChecked, /^\d{4}-\d{2}-\d{2}$/, `${s.id}: lastChecked must be YYYY-MM-DD`);
    assert.ok(s.checkedAgainst?.trim(), `${s.id}: missing checkedAgainst`);
    assert.ok(s.docs.length > 0, `${s.id}: needs at least one docs link`);
    for (const d of s.docs) assertHttpsUrl(d.url, `${s.id} docs`);
    const lines = s.content.split("\n");
    lines.forEach((line, i) => {
      const t = line.trim();
      if (HEADER.test(t) && t.length > 3) {
        assert.equal(lines[i + 1]?.trim(), SEP, `${s.id}: header "${t}" must be followed by a 45-char ─ separator`);
      }
    });
  }
});

test("interview prep is complete for every role", () => {
  for (const r of interview) {
    assert.ok(slugs.has(r.domainSlug), `${r.id}: unknown domainSlug "${r.domainSlug}"`);
    assert.match(r.id, /^[a-z0-9-]+$/, `${r.id}: id must be kebab-case (used as a page anchor)`);
    for (const key of ["format", "topics", "handsOn", "tips", "mistakes"]) {
      assert.ok(r[key]?.length > 0, `${r.id}: "${key}" is empty`);
    }
    for (const key of ["technical", "scenario", "behavioural"]) {
      assert.ok(r.questions?.[key]?.length > 0, `${r.id}: no ${key} questions`);
    }
  }
});

test("every career track has interview prep", () => {
  const careers = readFileSync(new URL("../src/app/careers/page.tsx", import.meta.url), "utf8");
  const trackNames = [...careers.matchAll(/^ {4}name: "(.+)",$/gm)].map((m) => m[1]);
  assert.ok(trackNames.length > 0, "could not find career tracks");
  const titles = new Set(interview.map((r) => r.title));
  for (const name of trackNames) assert.ok(titles.has(name), `career track "${name}" has no interview entry`);
});
