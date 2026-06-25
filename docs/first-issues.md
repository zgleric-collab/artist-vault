# First Issues For Contributors

Use this file as a seed list when creating GitHub issues. Each item should be
small enough for a new contributor to finish without understanding the whole
project.

## Good First Issues

### Add an Obsidian setup guide

Write `docs/obsidian-setup.md` with a minimal workflow:

- open a generated vault folder in Obsidian;
- use links between Source, Artwork, Reference, Direction, and Practice notes;
- keep Markdown as the source of truth;
- mention that plugins, Bases, and Canvas are optional.

### Add a public-domain source example

Add one safe source note under a new example folder. Use a public museum,
archive, or library source. Include:

- source URL;
- rights statement;
- retrieval date;
- a short note explaining why it is safe to include.

Do not download or commit large image files.

### Improve linter errors

Make `scripts/lint-vault.js` print a short remediation hint for common
mistakes, such as missing `rights`, missing `claim_type`, or using a prohibited
field.

### Add malformed note tests

Extend `scripts/test-vault.js` with tests for:

- unsupported `kind`;
- unsupported `claim_type`;
- `position: selected` without `candidate`;
- missing `source_url` on a source note.

### Translate the contribution guide to Chinese

Create `CONTRIBUTING.zh-CN.md`. Keep the same project boundaries as
`CONTRIBUTING.md`: no ranking, no private assets, no unsupported authority.

## Help Wanted Issues

### Define a direction-note protocol for local models

Draft a model-agnostic protocol for AI direction notes. It should describe what
context may be sent to a local model and what structured response should be
written back into the vault.

The protocol must not depend on one model brand.

### Design a review-queue report command

Propose and implement a command that reads `06 Review Queue` and summarizes
unresolved source, rights, and claim issues without contacting a remote service.

### Add a complete public practice case

Create a complete example using safe material:

- one Source note;
- one Artwork or Artifact note;
- one Reference note;
- one Direction note;
- one Practice note.

The human response can be fictional for privacy, but it must be labeled as an
example instead of presented as real user data.

## Issue Labels To Create

Suggested labels:

- `good first issue`
- `help wanted`
- `documentation`
- `vault-template`
- `linter`
- `skill`
- `example-case`
- `source-discipline`
- `privacy`
