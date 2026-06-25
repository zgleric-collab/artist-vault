# Contributing To Artist Vault

Artist Vault is a local-first practice vault for artists and AI collaborators.
It is not an art scoring project. Contributions should make creative work more
traceable, discussable, and useful inside a creator-owned archive.

## Good Contributions

- Improve the vault templates without locking them to one medium or workflow.
- Add sourced public-domain or openly licensed example notes.
- Improve the structural linter so invalid notes fail clearly.
- Improve the Skill instructions for agent-assisted studio work.
- Document real use cases from visual art, music, film, writing, dance,
  architecture, fashion, or other creative practice.
- Translate documentation while preserving the project's boundaries.

## Contributions To Avoid

- Ranking artists, artworks, styles, creators, or candidates.
- Adding universal taste claims without a source and a clear context.
- Uploading private images, confidential briefs, biometric data, or copyrighted
  material without permission.
- Treating a human decision as a training label for objective taste.
- Replacing cited sources with model memory.

## Local Setup

```bash
git clone https://github.com/zgleric-collab/artist-vault.git
cd artist-vault
npm test
```

Create a disposable vault from the template:

```bash
npm run vault:init -- "$HOME/Documents/Test Artist Vault"
npm run vault:lint -- --vault "$HOME/Documents/Test Artist Vault"
```

## Before Opening A Pull Request

Run:

```bash
npm test
```

Then check:

- New structured notes have frontmatter and pass `vault:lint`.
- Source, rights, and retrieval metadata are present when a note depends on an
  external source.
- Interpretation is marked as interpretation or hypothesis.
- Documentation does not promise a model backend, cloud service, universal art
  corpus, or Obsidian plugin that does not exist yet.

## Case Contributions

Example cases are welcome when they are safe to publish. A useful case usually
contains:

- a brief or creative question;
- source notes with URLs, rights, and retrieval dates;
- artwork or artifact notes with visible observations;
- one direction note that states or withholds a position;
- one practice note that preserves the human response.

Use public-domain, openly licensed, or self-owned material. When rights are
unclear, keep the case out of the public repository and use the review queue in
your private vault.

## Pull Request Shape

Keep pull requests small enough to review. Good PRs usually do one thing:

- add or improve one template;
- add one example case;
- improve one linter rule;
- improve one Skill instruction;
- clarify one documentation gap.

In the PR description, explain what changed, why it matters for creative
practice, and how you validated it.

## Maintainer Principles

- Local-first is the default.
- Markdown is the source of truth.
- Obsidian views are derived from notes, not required infrastructure.
- AI positions are challengeable hypotheses.
- Missing evidence should remain visible instead of being filled with invented
  authority.
