# Roadmap

**Sample project: Data Dashboard**

Optional guidance. Start with a useful result and name the evidence needed to take the next step.

## Outcomes and dependencies

| Milestone | Owner | Evidence to proceed | Depends on |
|---|---|---|---|
| Publish a validated dataset | Data engineering | Approved synthetic CSV loads as a versioned dataset. Malformed input leaves the last valid version intact. | Agreed columns and source permission |
| Serve filtered summaries | Backend | A date range and category return the expected total and daily counts for that version. | A validated dataset and agreed response fields |
| Show the same numbers in the browser | Frontend | Filtering the dashboard shows the API’s total and daily trend. No matches yield an empty view. | A verified API response |
| Verify recovery and handoff | Delivery lead | An independent check confirms the counts, access restrictions and recovery from an interrupted import. Studio links to the run evidence. | An end-to-end product slice |

The API and browser teams can work against the agreed response shape while ingestion is being built. Their integrated milestone uses the same published dataset version.

## Project management

Plan milestones, name an accountable owner for each slice and identify dependencies that allow work to proceed in parallel. Keep live status, next actions and bottlenecks in `records/WORK_LIST.md`. Link evidence and decisions from project records. At a milestone, review what happened and what it changes, then revise the sequence and the next owned action. Link to the design contract or check when it already defines the acceptance conditions.
