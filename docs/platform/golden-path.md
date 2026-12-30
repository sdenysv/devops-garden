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

The term was first introduced in 2018 by Charity Majors, who published a blog post titled *Software Sprawl, The Golden Path, and Scaling Teams With Agency.* In that article she argued that growing startups eventually need to **replace sprawling tools and workflows with golden paths** that **developers can follow**, to achieve repeatable results quickly.

She could easily have written *"replace sprawling tools and workflows with more structured workflows,"* but she **intentionally chose the word path**. The distinction matters because the **term creates a contrast with the bureaucratic tendency** in many organizations to impose rigid processes that **users eventually abandon**.

Applying the concept of paths has **several implications.** First, they should **not be invented in isolation**. The people building them **observe how users already work** and **identify patterns** that repeat again and again. **Paths evolve from observation rather than imagination.** They are discovered and reinforced over time.

A **college courtyard** is a great example of organically created golden paths.
Users tell us clearly what routes they need.

![College courtyard with paths worn into the grass](../assets/golden-path-courtyard.jpg)

Whenever we observe enough **repeatability**, we can **reinforce certain paths**. Users stay on them because **it's convenient**, **not** because we **force** them to.

## Path is an offer not a mandate

Second, paths function as an **offer** rather than a **mandate**. In Part 1 we discussed the tension between flexibility and standardization. Paths provide **an elegant way to resolve that tension**. **If designed well**, they become **the path of least resistance.** Users follow them because they make work easier and safer. Yet when a path does not fit a particular situation, users can still step away from it and pursue their goal through other means.

Third, the term introduces a useful level of abstraction, the simplified layer that hides underlying complexity while preserving the outcome. A path may be **implemented through different tools or exposed through multiple interfaces**. It may even **vary slightly between teams.** Yet the **underlying path remains the same**. It describes the **coordinated set of actions** that reliably **produce the output the user needs.**

For that reason, the **path is not the tool itself**. It is **the concept that organizes all the moving parts** required to produce the **outcome**. If you apply this idea in industries with their own terminology, you may **choose a different name.** What matters is preserving the underlying meaning.

## Degrees of freedom

Some promises are intentionally cut narrow.

Other promises are designed as what Charity Majors calls **a golden path**. They expose rich configuration options but **ship with defaults** so well chosen that users rarely deviate. In Boyan's organization, a provision environment capability might allow parameter changes but be engineered so that the standard configuration is secure, cost-efficient, and performant. **Users can override, but most won't need to.** This approach of "could do something but choose not to" for the sake of convenience is what we call **standardizing by design.**

The key insight is that freedom lives in the design of the promise. It's not a property of the underlying workflow, but a product decision about **how much complexity the platform absorbs and how much it exposes.**

More freedom increases surface area that introduces risk and maintenance overhead. More rigidity reduces adaptability and can limit user creativity. Neither extreme is inherently superior so each capability must be positioned deliberately.

## Related

- [Sprawl](../glossary/sprawl.md)
- Source: [Thinking in Platforms](../sources/thinking-in-platforms.md)
