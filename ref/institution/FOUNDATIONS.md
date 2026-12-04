# Foundations

**Sample project: Data Dashboard**

## Overview

The Data Dashboard helps a user see how many records match a date range and category and how that count changes over time. It turns an approved CSV into a trusted view of the data. A user can see which dataset version is in use and get the same total from the browser and the backend API.

## Concepts

1. **Approved dataset.** A permitted CSV, synthetic for the first slice, with dated records and categories. A validated import becomes a versioned dataset.
2. **Filtered summary.** A total count and daily counts calculated from the same dataset version, date range and category. The daily counts sum to the total.
3. **Product, institution and Studio.** The Data Dashboard is the product. Its institution is the people and agents, roles, skills, procedures and evidence used to build and run it. Studio is the institution’s operational interface for inspecting runs and acting within authority. The product dashboard serves end users.

## Principles

1. **Keep the numbers consistent.** Calculate summaries in the backend and show those results in the browser.
2. **Use approved data.** Validate before publishing a dataset version. Make its freshness and any import failure visible.
3. **Start with the smallest useful slice.** Spend more time or compute when it can resolve a material problem with the result.

## Approach

Load one approved synthetic CSV, validate and store it, serve filtered counts through the API and show the total and daily trend in a browser. Compare the result with counts calculated independently from the fixture. Then test a failed import and verify that the last valid version stays usable. [Design](DESIGN.md) · [Roadmap](ROADMAP.md)

This optional reference illustrates one way to connect a project's purpose to its concepts, principles and approach. Adapt the sections to the work.

## New-project file roster

| Project path | What it holds |
|---|---|
| `AGENTS.md` | Rules for how agents act and links to the project's sources |
| `institution/FOUNDATIONS.md` | Purpose, principles, scope, success, constraints and main pieces |
| `institution/DESIGN.md` | How the pieces work together. [Design](DESIGN.md) |
| `institution/ROADMAP.md` | Outcome sequence, dependencies and evidence needed for decisions. [Roadmap](ROADMAP.md) |
| `institution/ROLES.md` | Canonical role roster, authority, handoffs and skill links. [Roles](ROLES.md) |
| `institution/OPERATIONS.md` | How work runs, with the Operating Map and links to roles, skills, Studio and live records. [Operations](OPERATIONS.md) |
| `records/WORK_LIST.md` and `records/` | Live work state in the work list and decisions and evidence in project records |
| `docs/` | Ordinary project documentation |
| `.agents/skills/` or the project's own skill paths | Agent skills with `SKILL.md` and supporting tools. Use the links in Operations and `institution/ROLES.md`. |
| `institution/STUDIO.md` | What Studio shows, how to open it and where live state lives. [Studio](STUDIO.md) |

For an existing project, move the documents and update their links while preserving content, history and checks. Seed only missing documents.
