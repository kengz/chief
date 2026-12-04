# Roles

**Sample project: Data Dashboard**

Optional guidance for `institution/ROLES.md`. Group work by area and define the decisions each role owns. A role may cover several functions, and skills can be shared. Use the project's actual skill links and assignments.

## Lean organization

The agent project lead steers the whole project under its `AGENTS.md`. Specialties own execution and handoffs. Independent review reports findings directly to the lead.

| Area | Roles and decision rights | Dependency and handoff |
|---|---|---|
| Project leadership | Agent project lead owns priorities, resources, work across lanes and integration within scope | Uses verified findings to decide the next action or escalate beyond granted authority |
| Product and research | Product owns the user question and filters. Research checks whether users can interpret the total and trend. | Gives data and engineering the filter contract and examples of correct display |
| Data | Data governance owns source permission rules. Data engineering owns validation and storage. Analytics defines expected counts from the fixture. | Gives backend the published dataset version and independently calculated expected counts |
| Engineering | Backend owns API access and summary rules. Frontend owns how users filter and read the product dashboard. | Backend supplies the response contract and fixture. Frontend returns a browser walkthrough against it. |
| Delivery and support | Delivery lead owns release rehearsal and recovery. Independent reviewer reproduces the decisive checks. | Gives the lead verified evidence and any unresolved limits |

Link shared or owned skills to their `SKILL.md`, for example CSV validation, summary reconciliation or import recovery. Record active assignments in `records/WORK_LIST.md`.

For sustained parallel work, a pod can use an authorized persistent native work lane in its own session. Give it a named lane lead, scope, checks, stop condition and handoff. Share lanes across related specialties where that helps delivery. The project lead retains integration.
