# Artist Vault

Artist Vault is a local-first, Obsidian-compatible practice memory for artists
and their AI collaborators.

It does not grade art. It helps a creator preserve sources, connect references
to a live brief, record an AI direction as a challengeable hypothesis, and keep
the human response with the work.

## Start A Vault

```bash
git clone https://github.com/zgleric-collab/artist-vault.git
cd artist-vault
npm test
npm run vault:init -- "$HOME/Documents/My Artist Vault"
npm run vault:lint -- --vault "$HOME/Documents/My Artist Vault"
```

Open the resulting folder in Obsidian. The Markdown files are the source of
truth. Bases and Canvas can provide views over them, but no plugin, cloud
account, or vector database is required.

## The Practice Loop

```text
Source -> Artwork -> Reference -> Direction -> Practice -> Reflection
```

- **Source** records provenance, rights, and the original material.
- **Artwork** records source-backed work facts and visible observations.
- **Reference** explains a specific relation worth carrying into a project.
- **Direction** lets an AI collaborator state or withhold a creative position.
- **Practice** records the creator's final decision, disagreement, and next move.
- **Reflection** changes the studio's intent only when practice has earned it.

## Agent Skill

The bundled [Artist Vault Skill](skills/artist-vault/SKILL.md) works with
skills-compatible agents. It directs an agent to preserve source boundaries,
write Obsidian-compatible notes, and treat AI interpretation as a hypothesis
unless a source supports it.

## Contributing

Start with [CONTRIBUTING.md](CONTRIBUTING.md) and [ROADMAP.md](ROADMAP.md).
The best early contributions are small: one safer template, one clearer lint
rule, one sourced public example, or one documentation improvement that helps a
creator use the vault without trusting a black box.

Maintainers can seed GitHub Issues from [docs/first-issues.md](docs/first-issues.md).

## Scope

The starter template is media-neutral: an artifact can be an image, musical notation,
sound recording, movement notation, video, script, or spatial plan. The first
use case is visual practice because references and candidate images can be
reviewed directly.

This project does not yet provide a model backend, a cloud sync service, a
general art corpus, or an Obsidian plugin. Those are later layers, only useful
after creators have proven that the local practice loop is worth keeping.

## Project Layout

```text
vault-template/  A new Obsidian vault with note templates
skills/          Cross-agent workflow guidance
scripts/         Local vault initialization and structural linting
examples/        A shareable, metadata-only practice case
```

## Safety

Do not publish private images, biometric data, confidential briefs, or assets
with unclear redistribution rights. Keep uncertain provenance in the review
queue. A missing fact is better than a fabricated citation.
