---
name: artist-vault
description: Build and maintain a local, Obsidian-compatible artist practice vault from Markdown notes, source links, artwork references, creative briefs, visual-direction conversations, and practice reflections. Use when a creator wants to research references, preserve creative decisions, prepare a cited art-direction note, organize a visual practice in an Obsidian vault, or let an AI collaborator work from a creator-owned archive without grading art.
---

# Artist Vault

Use the vault as a practice memory, not an art-ranking system. Preserve the
creator's intent, keep sources traceable, separate visible facts from
interpretation, and make every AI position easy to challenge.

Read [note-contract.md](references/note-contract.md) before creating or
changing structured notes.

## Workflow

1. Read `00 Studio Intent.md`, the current brief, and only the notes relevant
   to the requested work.
2. Inspect source and artwork notes before making a historical, cultural, or
   material claim. Do not replace an absent source with model memory.
3. Create a reference note when a source matters to the current work. State the
   relation to carry forward and what must not be reduced to surface imitation.
4. Create a direction note for the current brief. Take a position only when the
   supplied materials make one responsible; otherwise use `position: withheld`.
5. Write the creator's response to a practice note verbatim or as a clearly
   attributed summary. A human decision is not a reward signal or universal
   preference label.
6. Move uncertain provenance, unsupported claims, and unresolved rights into
   `06 Review Queue` rather than treating them as settled knowledge.

## Direction Notes

For a visual direction, return these sections in order:

- Position or reason for withholding one.
- Observed evidence, limited to what is visible or documented.
- Interpretation, clearly marked as interpretation.
- Tradeoffs: what the path protects and what it gives up.
- Uncertainties and a question that can change the next iteration.

Never output a score, ranking, objective-best claim, clickability prediction,
or a claim that a creator's choice is training data for universal taste.

## Boundaries

- Treat original sources as immutable. Add a new note rather than rewriting a
  source extract.
- Keep source URLs and rights metadata with the source or artwork note.
- Do not copy private assets, biometric information, or confidential briefs
  into a shareable casebook.
- Use Obsidian links for relations. Bases and Canvas are derived views, not
  the source of truth.
- Keep the vault local by default. Ask before using a remote model or adding a
  web source.

## Commands

Create a new vault from the bundled template:

```bash
npm run vault:init -- /path/to/new-artist-vault
```

Lint structured notes without contacting a model or network service:

```bash
npm run vault:lint -- --vault /path/to/artist-vault
```

Use the template files as starting points. Keep an empty field empty or move a
note to review; do not invent metadata to satisfy the linter.
