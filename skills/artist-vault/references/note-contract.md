# Artist Vault Note Contract

Structured notes use YAML frontmatter. The file itself remains the source of
truth; properties make it inspectable in Obsidian Bases and by the linter.

## Required Shared Properties

```yaml
kind: source | artwork | reference | direction | practice | reflection
title: A human-readable title
```

## Claims

Use `claim_type` whenever a note makes a claim about art, a reference, or a
direction.

- `observation`: visible or directly recorded fact.
- `cited-interpretation`: an interpretation linked to a source.
- `hypothesis`: a provisional reading or AI proposal.
- `human-decision`: a creator's own decision or reflection.

Never upgrade a hypothesis to a cited interpretation without adding a source.

## Note-Specific Properties

| Kind | Required properties |
| --- | --- |
| `source` | `source_url`, `rights`, `retrieved_at` |
| `artwork` | `source`, `rights` |
| `reference` | `source`, `relevance` |
| `direction` | `brief`, `position`, `uncertainties` |
| `practice` | `brief`, `human_decision` |

For `direction`, `position` is `selected` or `withheld`. A selected position
also requires `candidate`. Withholding a position is valid when evidence,
context, consent, or material access is insufficient.

## Forbidden Properties

Do not add `score`, `rank`, `ranking`, `clickability`, or `cheapness`. They
turn situated practice into a false universal measurement.
