# Operations

**Sample project: Data Dashboard**

Optional guidance. The institution is who builds and runs the Data Dashboard and how they do it, including roles, skills, procedures and operating evidence. In an agent-native institution, agents own authorized work, run workflows and hand off reproducible evidence. Human decision owners retain their authority. Link `institution/ROLES.md`, the project’s agent skills and `institution/STUDIO.md` alongside the Operating Map.

## Operating Map

Map functions to owners, procedures, handoffs and evidence. The diagram shows how the mandate reaches the CSV-to-browser workflow and how verified results feed the lead’s next decision. The table adds the checks and owners behind those handoffs.

![Data Dashboard Operating Map showing the mandate, institutional areas, owned workflow, verification and release evidence, feedback to the lead, and Studio access to the same work and actions.](operating-map.svg)

| Function | Owner | Procedure and handoff | Live work and evidence |
|---|---|---|---|
| Direction and integration | Agent project lead | Assign the CSV-to-browser slice and turn verified results into the next decision | Milestone and decision |
| Product and research | Product | Define the date and category filters and what users need to see | Filter contract and acceptance cases |
| Data intake | Data engineering | Apply permission rules, validate the CSV and pass the published dataset version to backend | Import and validation results |
| Summary checks | Analytics | Calculate expected counts from the fixture independently and give them to backend and review | Reference counts and limits |
| API delivery | Backend | Serve the filtered total, daily counts and version to frontend | API response and access check |
| Browser delivery | Frontend | Display the same total and trend for the selected filters | Walkthrough checked against the API |
| Readiness and support | Delivery lead | Rehearse an interrupted import and hand the candidate to review | Recovery run and outstanding issues |
| Verification | Independent reviewer | Reproduce the counts and recovery checks, then give the lead the evidence | Review result and next decision |

Link the actual item or evidence in `records/WORK_LIST.md`, for example `../records/WORK_LIST.md#summary-check`. That path is illustrative. The work list owns live state. Link the authoritative item even when the next action lives in another checkout or lane. Bind evidence to the revision or run and state what was actually verified, such as a replay, bench measurement or preview check.

## Steering

Follow **Steering** in the project’s root `AGENTS.md`. Compare outcomes and priorities with the mandate and principles. Check whether each needed function has an owner and clear handoffs. Use quality evidence and blockers to choose the next action within scope and available resources. Record the decision in the existing work item. Escalate decisions outside granted authority to the human owner.

If an interrupted CSV import exposes a test gap, assign data engineering a retry check and link the result in the same work item. Use an authorized lane for sustained independent work and recurring gaps to grow or advance the institution.

## Studio

[Studio](STUDIO.md) opens the same Operating Map, procedures, run evidence and permitted actions. The work list remains the source of live work state.

## Grow and advance

1. **Grow through real work.** Observe handoffs and unresolved work. Give a missing function an owner and procedure, remove obsolete steps and update the Operating Map. If failed imports have no recovery owner, assign one and link the tested procedure.
2. **Advance through research and testing.** Specialties survey their fields and favor primary sources. Test a promising method on a real workflow, record evidence and limits, and retain verified improvements in maintained skills and workflows. Check the improvement on the next run.
