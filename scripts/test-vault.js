"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { lintVault, parseFrontmatter } = require("./lint-vault");

const exampleVault = path.join(__dirname, "..", "examples", "quiet-form");
const valid = lintVault(exampleVault);
assert.equal(valid.errors.length, 0, valid.errors.join("\n"));
assert.equal(valid.checked, 5, "Expected five structured example notes.");

const parsed = parseFrontmatter("---\nkind: direction\ntitle: Test\n---\nBody");
assert.equal(parsed.data.kind, "direction");
assert.equal(parsed.body, "Body");

const invalidVault = fs.mkdtempSync(path.join(os.tmpdir(), "artist-vault-invalid-"));
fs.writeFileSync(path.join(invalidVault, "bad.md"), "---\nkind: direction\ntitle: Bad note\nclaim_type: hypothesis\nbrief: Test\nposition: withheld\nuncertainties: Test\nscore: 92\n---\n");
const invalid = lintVault(invalidVault);
assert.equal(invalid.errors.length, 1, "Expected the linter to reject a score field.");
assert.match(invalid.errors[0], /not allowed/);

console.log("Artist Vault tests passed.");
