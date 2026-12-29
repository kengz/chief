# Operations

**Sample project: Data Dashboard**

Optional guidance. The institution is who builds and runs the Data Dashboard and how they do it, including roles, skills, procedures and operating evidence. Agents own authorized work, run workflows and hand off reproducible evidence. Human decision owners retain their authority. Link `institution/ROLES.md`, the project’s agent skills and `institution/STUDIO.md` alongside the Operating Map.

## Operating Map

Keep one whole-project Operating Map. Show who sets direction, how the work moves, who owns each decision and how results feed back. Use [Roles](ROLES.md) for ownership and Project Management in the project's Work List for current work.

![Whole-project Operating Map. The Founder and Project Lead guide Product and Delivery and Studio Engineering. Independent Review returns findings to the lead.](operating-map.svg)

### Derive the map

1. Start with the outcomes, constraints and success measures in [Foundations](FOUNDATIONS.md). Use [Design](DESIGN.md) to identify the decisions, inputs and outputs needed to deliver them. Name accountable roles and the expertise they maintain in Roles.
2. Order stages by what each one needs and hands to the next owner. Show meaningful parallel work and feedback. Include the work the project does and the work that builds and improves Studio. Use distinct workflows when their decisions differ and link where they meet.
3. Group related specialties around a decision or shared input. For each specialty, name the accountable owner, required input, expected inspectable result and receiving decision. When a result is pending or held, record its owner and limit in the working view or work item. Put tools and examples in the working view or methods.
4. Keep one hierarchy with stable stage and specialty identities. The embedded diagram and [Studio Operating Map](STUDIO.md#institution) show the same names, order and handoffs. Keep the description visible and link the title directly to its working Studio view when one exists. Check one real path at phone and desktop widths, including the return.

| Order | Product and delivery workflow | What Studio provides |
|---|---|---|
| 1 | Observe the user’s work. Define the question, filters and acceptance cases. | The agreed question and its test cases |
| 2 | Admit and validate the source and publish a dataset version. | Import status, validation and authorized retry |
| 3 | Reconcile the summary against independently calculated fixture totals. | The fixture, filters and results on the same run |
| 4 | Serve filtered results through the API and verify the same counts and filters in the browser. | The checked response, browser evidence and open issues |
| 5 | Pilot after Independent Review and resolve support cases. | Use evidence, failure recovery and the next change |

1. **Studio workflow.** Capture a need and connect inputs and outputs. Review the affected journey against the Delivery Bar and deliver working changes with rollback. The lead and specialists use the checked result to select the next improvement.
2. **Specialties.** Show the checks inside each stage. Data intake, for example, includes permission and provenance as well as schema validation and retry. Tie the method and its evidence to the same run.

| Stage and specialty | Owner | Tool | Required input | Runbook | Output | Independent check |
|---|---|---|---|---|---|---|
| Reconcile the summary. Independent fixture totals. | Analytics | Python 3 standard-library CSV parser | Synthetic rows with date and category, plus the agreed date range and category | [Summary reconciliation](DESIGN.md#summary-reconciliation-runbook) | Expected total and daily counts | Count the matching rows by hand and compare the API and browser counts for the same dataset version and filters. |

### Functions and evidence

| Function | Owner | Procedure and handoff | Live work and evidence |
|---|---|---|---|
| Direction and integration | Agent project lead | Assign the CSV-to-browser slice and turn verified results into the next decision | Milestone and decision |
| Product and research | Product | Define the date and category filters and what users need to see | Filter contract and acceptance cases |
| Data intake | Data engineering | Apply permission rules, validate the CSV and pass the published dataset version to backend | Import and validation results |
| Summary checks | Analytics | Calculate expected counts from the fixture independently and give them to backend and review | Reference counts and limits |
| API delivery | Backend | Serve the filtered total, daily counts and version to frontend | API response and access check |
| Browser delivery | Frontend | Display the same total and trend for the selected filters | Walkthrough checked against the API |
| Studio integration | Studio Engineering | Connect the same dataset, tools, actions and results across the Studio views | A shared run with visible actions and checked human and agent access |
| Readiness and support | Delivery lead | Rehearse an interrupted import and hand the candidate to review | Recovery run and outstanding issues |
| Verification | Independent reviewer | Reproduce the counts and recovery checks, then give the lead the evidence | Review result and next decision |

Link the actual item or evidence in `records/WORK_LIST.md`, for example `../records/WORK_LIST.md#summary-check`. That path is illustrative. The work list owns live state. Link the authoritative item even when the next action lives in another checkout or lane. Bind evidence to the revision or run and state what was actually verified, such as a replay, bench measurement or preview check.

## Steering

Follow **Steering** in the project’s root `AGENTS.md`. The lead keeps one current project outcome goal tied to Foundations, the relevant map path, Project Management and the Delivery Bar. The work item holds the current owner, next result and limits. Review the whole workflow at milestones and the affected interaction as it changes. Use evidence and blockers to choose the next action. Escalate decisions outside granted authority to the human owner.

If an interrupted CSV import exposes a test gap, assign data engineering a retry check and link the result in the same work item. Use an authorized lane for sustained independent work and recurring gaps to grow or advance the institution.

### Progress measures

1. **Success.** Did the verified result meet the project’s target and applicable limits?
2. **Capability.** What real work can the team now repeat through the normal workflow? Show the demonstrated scope and evidence.
3. **Velocity.** How much time elapsed from starting a comparable item to its verified result?
4. **Throughput.** How many verified changes or conclusive decisions finished in the period? Count each item once and keep unlike units separate.
5. **Efficiency.** What attributable resources did a comparable result use? Use the units relevant to the work, such as tokens, compute or material.

Keep the five headings stable. Foundations defines project success. Design explains how to measure it. Compare revisions against a matched baseline with the applicable limits. Start with measures the existing workflow can produce quickly. Use a focused test when the current evidence misses a material difference.

Specialists refine the underlying measures in their existing guidance as the work changes. Keep each result with its revision, conditions, units, method and evidence in the existing workflow data. Studio reads that same result where it shows the decision. Retain the earlier definition with its results so comparisons can be reproduced.

### Project Management view

The lead assigns one owner to this view and sets the review cadence to fit the project’s pace, risk and decision dates. The owner refreshes the view when evidence changes a decision or a milestone is reached.

Use the existing dated work items and run receipts to show the five measures in order for a day, week or milestone. Include the period, units, evidence and the next decision the results inform. Compare equivalent periods or work when available, and mark missing evidence as unknown.

Derive a progress view on demand from Project Management. When a measure changes a decision, record the result in its existing work item. The existing dated history supports trends. Keep workflow performance separate from project outcomes and use the Delivery Bar to verify quality.

## Studio

[Studio](STUDIO.md) opens Roles and Expertise and the Operating Map together in Institution, real workflow actions in Operator, and the dashboard experience in Product. All views use the same run state, evidence, identity and access model. The work list remains the source of live work assignments.

## Delivery Bar

1. Keep the **Delivery Bar** in Operations. Summarize durable founder feedback and benchmarks and link to the Delivery Bar in **Project Management** near the top of `records/WORK_LIST.md`. Link the Delivery Bar from startup and its relevant criteria from each brief. Keep assignments and results in the work list.
2. Give each lane one outcome, the relevant reference, evidence, accepted behavior to preserve and actual limits. Let the worker choose the method. The lead sets the bar, inspects the actual artifact and steers when a result changes the next decision. An independent reviewer checks the decisive evidence on the exact release.
3. Add guidance where a real failure earns it and remove instructions that have stopped helping. Give agents measured resource signals and let them see the effects of their work. Use the next real delivery to check that the improvement changed behavior.
4. Put concrete examples of the intended interaction and evidence in the Delivery Bar. Prove the workflow on the smallest real subject that can expose a wrong result. At a milestone, a nonbuilder starts from the ordinary entry, makes the decision and checks the result and recovery against the source. For work representing external evidence or an agreed design, compare the source, accepted baseline where one exists, and delivered result across the full affected journey, including transitions and context. Check for omissions and wrong associations or placements as well as correct items; distinguish observed, proposed, estimated and unknown. Record discrepancies and their owners in the existing work item. The lead inspects the combined result before calling it ready. Track navigation, usable interaction and verified evidence as distinct claims.
5. Deliver coherent increments through the usual authorized entry. Check build, startup, access, the changed journey and rollback. Land checked work and portable evidence in Git through the project's normal delivery path. Keep product availability, underlying evidence and any claim of qualification distinct. Link unfinished work and its owner in Project Management and continue the next authorized improvement.

## Grow and advance

1. **Grow through real work.** Observe handoffs and unresolved work. Give a missing function an owner and procedure, remove obsolete steps and update the Operating Map. If failed imports have no recovery owner, assign one and link the tested procedure.
2. **Advance through research and testing.** Specialties survey their fields and favor primary sources. Test a promising method on a real workflow, record evidence and limits, and retain verified improvements in maintained skills and workflows. Check the improvement on the next run.
