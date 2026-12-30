---
title: Conventions
---

# Conventions

- A capability folder (`docs/<capability>/`) is created with its first note, with an `index.md` and a nav entry. No empty folders.
- One idea per note. Split when a note covers two.
- File names: lowercase, hyphens, unique across the whole wiki (links use the name).
- Required frontmatter: `title`, `capability`, `type`, `maturity`.
- Optional: `tags`, `depends_on`, `related`, `contrasts_with`, `sources`.
- Use relative markdown links in the body.
- New note: copy a block from [Templates](templates/index.md), or run `scripts/garden.py new <type> <capability> <name>`.
- Before committing: `python scripts/garden.py check`, then `python scripts/garden.py gen` (refreshes the maturity board and `docs/assets/graph.json`).
