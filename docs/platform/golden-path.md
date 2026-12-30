---
title: Golden path
capability: platform
type: practice
maturity: seed
tags: [platform, golden-path, product-mindset]
depends_on: []
related: [sprawl]
contrasts_with: []
sources: [thinking-in-platforms]
---

# Golden path

A golden path is a service the platform offers for a recurring need, shaped so that following it is the easiest and safest way to get the result.
Users take it because it is convenient. Nobody forces them.

## Problem

Teams grow and every team picks its own tools and workflows. That is [sprawl](../glossary/sprawl.md).
The usual answer is a rigid, central process. People find it annoying and eventually abandon it, so sprawl comes back.

The term comes from Charity Majors (2018, *Software Sprawl, The Golden Path, and Scaling Teams With Agency*).
Her argument: growing startups need to replace sprawling tools and workflows with golden paths developers can follow, to get repeatable results quickly.
She picked "path" on purpose, as a contrast to bureaucratic processes.

## Approach

**Discover it, don't invent it.**
Watch how users already work and look for patterns that repeat.
Paths come from observation, not imagination. The book's example is a college courtyard: people wear down grass where they actually walk, and that tells you where to put the paved route.
When you see enough repeatability, reinforce that path.

**Shape of a path.**
Input comes in through an interface, a capability does the work within defined criteria, and an output comes back that the user can use.
Example: a team needs a database. They give size and type, the capability provisions it within policy, and they get back credentials and connection details.

**Make it an offer, not a mandate.**
If it is well designed it becomes the path of least resistance. When it does not fit a situation, users can step off it and reach their goal another way.

**Standardize by design.**
Expose configuration, but ship defaults so well chosen that users rarely change them.
Users can override, most will not need to.
How much complexity the platform absorbs and how much it exposes is a product decision, not a property of the underlying workflow.

**The path is not the tool.**
One path can be implemented with different tools, exposed through several interfaces (cli, portal button, api, chat, ai agent), and even vary a bit between teams.
The path stays the same. It is the concept that organizes the moving parts to produce the outcome.

**Fit into existing workflows.**
Interfaces should blend into how people already work. The interface is often an existing chat or intranet button wired to a capability, and a poor fit is one of the most common reasons platforms fail to get adopted.

## Forces / trade-offs

| more freedom | more rigidity |
|---|---|
| more surface area, risk and maintenance | less adaptability, less room for creativity |

Neither end is better. Each capability has to be positioned deliberately.
The golden path sits in between: rich options, strong defaults.

## When to use

- You see the same need over and over (databases, environments, pipelines) and teams solve it in different ways.
- You want standardization without a rigid process people will route around.

## When not to use

These come from my reading of the source, not from a list in the book.

- You have not observed enough repeatability yet. A path built on a guess is a process in disguise.
- The need is rare or very specific to one team. A narrow promise or no path may fit better.

## Things to watch

- If users keep stepping off the path, that is feedback. Something in the path does not fit, so refine it. Errors should say what went wrong and how to proceed.
- If the promise leaks tool details, every tool change forces a renegotiation with users.

## Related

- [Sprawl](../glossary/sprawl.md)
- Source: [Thinking in Platforms](../sources/thinking-in-platforms.md)
