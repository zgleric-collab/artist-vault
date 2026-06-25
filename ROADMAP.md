# Roadmap

Artist Vault should grow from a reliable local practice loop before it becomes
a model backend, plugin, or public corpus. The roadmap is intentionally staged
so the project does not outrun its evidence.

## Phase 0: Public Foundation

Status: current.

- Keep the repository focused on a local-first artist vault.
- Maintain the starter vault template.
- Maintain the structural linter.
- Maintain the Agent Skill.
- Publish a small example that demonstrates source, reference, direction, and
  practice notes without private assets.

## Phase 1: Real Practice Cases

Goal: prove that the vault helps actual creative work.

- Add three complete public cases using safe source material.
- Add one case where the agent withholds a position because evidence is
  insufficient.
- Add one case where the human rejects or revises the agent's first direction.
- Add clearer Obsidian setup guidance for links, folders, Bases, and Canvas.
- Add a review checklist for rights, provenance, and unsupported claims.

## Phase 2: Better Vault Quality Tools

Goal: make the vault harder to corrupt and easier to maintain.

- Improve frontmatter parsing and diagnostics.
- Add link validation for local Obsidian links.
- Add source URL validation as an optional network check.
- Add tests for malformed notes, unsupported claim types, and private-data
  warnings.
- Add a simple report command that summarizes unresolved review-queue items.

## Phase 3: Model-Agnostic Agent Workflow

Goal: let creators use their preferred AI backend without changing the vault.

- Define a model-agnostic direction-note protocol.
- Add examples for local models such as Ollama.
- Add examples for compatible remote model endpoints.
- Keep all model output traceable to vault notes and user-supplied sources.
- Require explicit consent before sending private vault content to a remote
  service.

## Phase 4: Obsidian Integration

Goal: make the project easier to use inside Obsidian after the note contract is
stable.

- Provide recommended Bases views.
- Provide optional Canvas examples for creative relationships.
- Evaluate whether a small Obsidian plugin is truly needed.
- If a plugin is added, keep Markdown notes usable without it.

## Phase 5: Community Casebook

Goal: collect public examples without turning the project into a taste oracle.

- Accept public-domain, openly licensed, and self-owned cases.
- Preserve multiple human positions when a case contains disagreement.
- Avoid consensus answers, leaderboards, or correctness metrics.
- Use the casebook to improve prompts, templates, and source discipline.

## Not Planned For The First Public Version

- A universal taste model.
- A public ranking benchmark.
- Automatic judging of artists or artworks.
- Cloud-first storage.
- A large copyrighted image corpus.
- Personal styling, biometrics, video, dance, architecture, or music automation
  as first-version promises.
