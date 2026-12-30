# devops-garden

Personal devops / sre / platform engineering knowledge base. Markdown notes, linked like a wiki,
built with mkdocs-material. Notes start as seeds and grow.

Site: https://sdenysv.github.io/devops-garden/

## Framework

Each note is described on three independent axes (details in `docs/about/framework.md`):

- capability (where it lives): delivery, reliability, observability, infrastructure, security,
  platform, cost, organization. A capability is something a team can do, not a tool.
- type (what kind of note): concept, practice, howto, reference, decision, source, glossary.
  Based on Diataxis, plus additions for personal notes.
- maturity: seed, growing, evergreen.

Notes link to each other with typed frontmatter keys: `depends_on`, `related`, `contrasts_with`,
`sources`. Concept and practice notes include a "Forces / trade-offs" section
(reliability, velocity, cost, security, cognitive load).

## Structure

```
docs/
  <capability>/     one folder per capability, created with its first note
  about/            framework, conventions, generated maturity board
  sources/          books, talks, papers
  glossary/         one short note per term
templates/          one template per note type (copy to start a note)
scripts/garden.py   check | gen | new
mkdocs.yml          site config and nav
.github/workflows/  builds and deploys to GitHub Pages on push to main
```

## Working with it

```bash
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
.venv/bin/python scripts/garden.py new concept infrastructure my-note   # new note from template
.venv/bin/python scripts/garden.py check                                # validate frontmatter and links
.venv/bin/python scripts/garden.py gen                                  # regenerate maturity board
.venv/bin/mkdocs serve                                                  # preview at localhost:8000
```

New notes also need an entry in the `nav` of `mkdocs.yml`.
