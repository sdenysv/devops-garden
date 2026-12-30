---
title: Framework
---

# Framework

Every note is described on three independent axes. Folders give the capability,
frontmatter gives the rest, and links carry the structure between notes.

## 1. Capability (where it lives)

A capability is something a team can do, not a tool.

| Capability | Scope |
|---|---|
| delivery | CI/CD, releases, GitOps |
| reliability | SLOs, incidents, postmortems, capacity |
| observability | metrics, logs, traces, alerting |
| infrastructure | compute, networking, storage, IaC, containers |
| security | supply chain, secrets, identity, policy |
| platform | platform as product, golden paths, DX |
| cost | finops, efficiency |
| organization | on-call, team topologies, culture |

## 2. Type (what kind of note)

Based on [Diataxis](https://diataxis.fr), with additions for a personal base.

| Type | Purpose |
|---|---|
| concept | explains an idea and why it matters |
| practice | a pattern or approach, with trade-offs |
| howto | step-by-step procedure or runbook |
| reference | cheat sheets, commands, snippets |
| decision | my own opinion and reasoning |
| source | notes on a book, talk or paper |
| glossary | short definition |

## 3. Maturity

| Level | Meaning |
|---|---|
| seed | rough capture, may be wrong |
| growing | structured, partly verified, linked |
| evergreen | trusted, reviewed, sources cited |

## Forces

Practice and concept notes name the forces in tension:
reliability, velocity, cost, security, cognitive load.
Every "Forces / trade-offs" section says which way the choice pushes each one.

## Links

Frontmatter keys: `depends_on`, `related`, `contrasts_with`, `sources`.
Values are note file names without extension. `scripts/garden.py check` verifies they exist.
Sources link to the concepts they produced, and concepts link back to sources.
