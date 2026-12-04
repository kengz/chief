# Studio

**Sample project: Data Dashboard**

Optional guidance for `institution/STUDIO.md`. Record how to open and use Studio so another person or agent can reproduce the operational workflow and verify parity. The product dashboard shows filtered counts and trends to end users. Studio is the UI for running the institution.

## Entry and use

1. Link the Studio entry point and give its launch or access instructions. Identify the revision and who can inspect results or take actions.
2. The sample can use a web frontend over a shared backend that owns state and enforces permissions. Where used, AG-UI carries agent interaction events.
3. Open the [Operating Map](OPERATIONS.md#operating-map), select the import workflow and follow the link to the work item and run evidence. The evidence gives the input version and validation result. An authorized operator or agent can retry a failed import through the same operation.

## Check parity

Open the same work item on the same revision as a person and as an authorized agent. Compare the state, evidence and actions each role is allowed. Verify that a read-only role can inspect the result and cannot retry the import. Keep live state in `records/WORK_LIST.md` and decisions and evidence in `records/`. Studio reads that state through the shared service.
