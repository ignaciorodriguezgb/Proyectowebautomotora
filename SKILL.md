---
name: project-initialization
description: Use when starting any new project — websites, web apps, presentations, dashboards, systems, APIs, components, or any creative/technical build. Triggers on phrases like "create", "build", "start", "new project", "make a", "develop", "I need a", or when a blank-slate task is presented.
---

# Project Initialization & Creation Guide

## Overview

Every project, regardless of size or type, follows a structured initialization sequence. This guarantees quality, avoids rework, and ensures UI/UX consistency from the first line of code.

**Core principle:** Never start building before understanding. Never build UI without design skills. Never finish without verification.

---

## Step 1 — Initialize the Environment

**REQUIRED SKILL:** `superpowers:using-superpowers`

Invoke this skill at the very beginning of every new conversation or project session. It sets up the skill resolution system so all subsequent skills are properly available.

---

## Step 2 — Brainstorm & Gather Requirements

**REQUIRED SKILL:** `superpowers:brainstorming`

Before writing a single line of code or design, use brainstorming to extract:

- Project type (web app, landing page, presentation, API, system, component...)
- Target audience and purpose
- Tech stack preferences or constraints
- Visual style, brand, or reference designs
- Scope: is this a full system or a focused deliverable?
- Deadline or complexity expectations

> Do NOT skip this step even for "simple" requests. Requirements always evolve once questions are asked.

---

## Step 3 — Assess Complexity & Choose Path

```dot
digraph complexity_path {
    "Brainstorm complete" [shape=doublecircle];
    "Is it complex?" [shape=diamond];
    "Write Plan" [shape=box];
    "Execute Plan" [shape=box];
    "Go directly to creation" [shape=box];
    "Does it have UI?" [shape=diamond];
    "Apply UI skills" [shape=box];
    "Build" [shape=box];

    "Brainstorm complete" -> "Is it complex?";
    "Is it complex?" -> "Write Plan" [label="yes"];
    "Write Plan" -> "Execute Plan";
    "Execute Plan" -> "Does it have UI?";
    "Is it complex?" -> "Go directly to creation" [label="no"];
    "Go directly to creation" -> "Does it have UI?";
    "Does it have UI?" -> "Apply UI skills" [label="yes"];
    "Does it have UI?" -> "Build" [label="no"];
    "Apply UI skills" -> "Build";
}
```

### Complex projects (multi-step, systems, APIs + frontend, dashboards, full apps)

**REQUIRED SKILLS (in order):**
1. `superpowers:writing-plans` — produce an exhaustive implementation plan with steps, files, dependencies
2. `superpowers:executing-plans` — execute the plan step by step with review checkpoints

**Complexity signals:**
- Multiple interconnected modules
- Backend + frontend
- Database design
- Auth flows
- Multi-page applications
- Real-time features

### Simple projects (single-page, landing, presentation, isolated component)

Skip the plan and go directly to creation — but still apply UI skills if there is a visual component.

---

## Step 4 — UI/UX Creation (ALWAYS apply if there is any visual output)

**NEVER create UI, components, pages, presentations, dashboards, or any visual output without these two skills. No exceptions.**

**REQUIRED SKILLS (always both, always in order):**

1. `frontend-design` — production-grade component and interface construction, layout systems, visual hierarchy, spacing, typography
2. `ui-ux-pro-max` — 50+ design styles, 161 color palettes, 57 font pairings, UX guidelines, accessibility, interaction patterns

**Applies to:**
- Web pages and landing pages
- Dashboards and admin panels
- Presentations and slide decks
- UI components (buttons, forms, cards, modals...)
- Email templates
- Any output the user will see visually

---

## Step 5 — 21st.dev Component Creation Protocol

When the user requests a component from **21st.dev** (or a "magic component", "registry component", or component using the `npx shadcn` registry pattern), and **no prior design context has been established**, STOP and ask the following customization questions before generating anything:

| Question | Why it matters |
|----------|---------------|
| What is the component's purpose and where will it be used? | Determines layout, density, interaction model |
| What color palette or brand colors should it follow? | Avoids generic/clashing defaults |
| Light mode, dark mode, or both? | Affects token selection and contrast |
| Which framework and version? (React, Next.js, Vue...) | Determines syntax and imports |
| Should it match an existing design system? (Tailwind, shadcn/ui, custom...) | Avoids breaking visual consistency |
| Any specific animations, transitions, or micro-interactions? | Sets motion expectations |
| Responsive behavior: mobile-first, desktop-only, or adaptive? | Determines breakpoint strategy |
| Any accessibility requirements? (ARIA, keyboard nav, screen readers) | Prevents a11y rework later |

> If the user has already answered these in the brainstorming phase or provided a design brief, skip to generation directly.

---

## Step 6 — Development Best Practices (for code-producing projects)

Apply these skills at the appropriate moments during development:

| When | Skill |
|------|-------|
| Before writing any feature or fix | `superpowers:test-driven-development` |
| When a bug or unexpected behavior appears | `superpowers:systematic-debugging` |
| When working on independent parallel tasks | `superpowers:dispatching-parallel-agents` |
| Before claiming work is complete | `superpowers:verification-before-completion` |
| After completing a major feature or step | `superpowers:requesting-code-review` |
| Before deploying or merging to production | `engineering:deploy-checklist` |

---

## Step 7 — Verification Before Completion

**REQUIRED SKILL:** `superpowers:verification-before-completion`

Before telling the user "it's done", "it's ready", or "it's working":

- Run the project / open in browser / execute tests
- Confirm no console errors, broken imports, or missing assets
- Verify the output matches what was defined in the brainstorming phase
- Do NOT claim success based on code that looks correct — run it

---

## Quick Reference

```
New project arrives
  → superpowers:using-superpowers
  → superpowers:brainstorming
  → complex? → superpowers:writing-plans → superpowers:executing-plans
  → simple?  → go direct
  → has UI?  → frontend-design + ui-ux-pro-max (ALWAYS both)
  → 21st.dev component + no context? → ask 8 questions first
  → coding?  → superpowers:test-driven-development
  → done?    → superpowers:verification-before-completion
```

---

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Starting to code before brainstorming | Always run brainstorming first, even for "simple" requests |
| Building UI without `frontend-design` or `ui-ux-pro-max` | These are non-negotiable for any visual output |
| Generating a 21st.dev component without asking questions | Ask all 8 customization questions if no context exists |
| Claiming work is done without running it | Always execute `verification-before-completion` |
| Skipping the plan for a complex project | If it has 3+ moving parts, it needs a written plan |
| Using only one of the two UI skills | Both `frontend-design` AND `ui-ux-pro-max` are required together |
