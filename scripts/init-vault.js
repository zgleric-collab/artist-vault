#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

function main() {
  const target = process.argv[2];
  if (!target) throw new Error("Usage: node scripts/init-vault.js /path/to/new-vault");
  const destination = path.resolve(target);
  if (fs.existsSync(destination) && fs.readdirSync(destination).length) {
    throw new Error(`Refusing to overwrite a non-empty directory: ${destination}`);
  }
  fs.mkdirSync(destination, { recursive: true });
  fs.cpSync(path.join(__dirname, "..", "vault-template"), destination, { recursive: true, force: false, errorOnExist: true });
  process.stdout.write(`Artist Vault created at ${destination}\n`);
}

try {
  main();
} catch (error) {
  process.stderr.write(`artist-vault: ${error.message}\n`);
  process.exitCode = 1;
}
