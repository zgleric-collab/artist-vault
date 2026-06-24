#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const allowedKinds = new Set(["source", "artwork", "reference", "direction", "practice", "reflection"]);
const allowedClaims = new Set(["observation", "cited-interpretation", "hypothesis", "human-decision"]);
const prohibitedFields = new Set(["score", "rank", "ranking", "clickability", "cheapness"]);

function lintVault(vaultPath) {
  const absolute = path.resolve(vaultPath);
  if (!fs.existsSync(absolute)) throw new Error(`Vault does not exist: ${absolute}`);
  const files = walk(absolute).filter((file) => file.endsWith(".md"));
  const errors = [];
  let checked = 0;

  files.forEach((file) => {
    const parsed = parseFrontmatter(fs.readFileSync(file, "utf8"));
    if (!parsed) return;
    checked += 1;
    const relative = path.relative(absolute, file);
    validateNote(parsed.data, relative, errors);
  });

  return { checked, errors };
}

function validateNote(data, file, errors) {
  const kind = data.kind;
  if (!kind) return;
  if (!allowedKinds.has(kind)) {
    errors.push(`${file}: kind must be one of ${[...allowedKinds].join(", ")}.`);
    return;
  }

  Object.keys(data).forEach((key) => {
    if (prohibitedFields.has(key.toLowerCase())) {
      errors.push(`${file}: ${key} is not allowed. Artist Vault does not grade or rank art.`);
    }
  });

  if (!nonEmpty(data.title)) errors.push(`${file}: title is required.`);

  if (["source", "artwork", "reference", "direction"].includes(kind) && !nonEmpty(data.claim_type)) {
    errors.push(`${file}: claim_type is required.`);
  }
  if (data.claim_type && !allowedClaims.has(data.claim_type)) {
    errors.push(`${file}: claim_type must be one of ${[...allowedClaims].join(", ")}.`);
  }

  if (kind === "source") {
    requireFields(data, file, errors, ["source_url", "rights", "retrieved_at"]);
  }
  if (kind === "artwork") {
    requireFields(data, file, errors, ["source", "rights"]);
  }
  if (kind === "reference") {
    requireFields(data, file, errors, ["source", "relevance"]);
  }
  if (kind === "direction") {
    requireFields(data, file, errors, ["brief", "position", "uncertainties"]);
    if (data.position && !["selected", "withheld"].includes(data.position)) {
      errors.push(`${file}: position must be selected or withheld.`);
    }
    if (data.position === "selected" && !nonEmpty(data.candidate)) {
      errors.push(`${file}: a selected direction requires candidate.`);
    }
  }
  if (kind === "practice") {
    requireFields(data, file, errors, ["brief", "human_decision"]);
  }
}

function requireFields(data, file, errors, fields) {
  fields.forEach((field) => {
    if (!nonEmpty(data[field])) errors.push(`${file}: ${field} is required for this note type.`);
  });
}

function parseFrontmatter(content) {
  if (!content.startsWith("---\n")) return null;
  const close = content.indexOf("\n---\n", 4);
  if (close === -1) return null;
  const data = {};
  content.slice(4, close).split("\n").forEach((line) => {
    const separator = line.indexOf(":");
    if (separator < 1) return;
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, "");
    data[key] = value;
  });
  return { data, body: content.slice(close + 5) };
}

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === ".obsidian" || entry.name.startsWith(".")) return [];
    const full = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(full) : entry.isFile() ? [full] : [];
  });
}

function nonEmpty(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function main() {
  const index = process.argv.indexOf("--vault");
  if (index === -1 || !process.argv[index + 1]) {
    throw new Error("Usage: node scripts/lint-vault.js --vault /path/to/vault");
  }
  const result = lintVault(process.argv[index + 1]);
  if (result.errors.length) {
    process.stderr.write(`Artist Vault lint found ${result.errors.length} issue(s):\n`);
    result.errors.forEach((error) => process.stderr.write(`- ${error}\n`));
    process.exitCode = 1;
    return;
  }
  process.stdout.write(`Artist Vault lint passed: ${result.checked} structured note(s) checked.\n`);
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    process.stderr.write(`artist-vault: ${error.message}\n`);
    process.exitCode = 1;
  }
}

module.exports = { lintVault, parseFrontmatter, validateNote };
