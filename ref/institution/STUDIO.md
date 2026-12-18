# Studio

**Sample project: Data Dashboard**

Use one unified Studio per project. Give it the distinct views the work needs. The Data Dashboard example uses Institution, Operator and Product views. A project may combine related views or add more while keeping one shared state, evidence, identity and access model.

Use the [shared Studio design system](https://github.com/kengz/chief/blob/main/ref/studio/README.md#design-system) for components, Linear-style visuals, and motion. Keep the same page hierarchy, navigation and control treatments where the work is comparable. Give each project's evidence the main surface and record its approved palette and distinctive details here.

## Project design system

1. Record the approved theme, typefaces and fallbacks, and light and dark palette tokens for surfaces, text, borders, accents, focus, and status. Describe where signature finishes apply and which colors are reserved for the project’s data or evidence.
2. Link the project’s implemented theme and representative components. Extend the approved preview's treatments to every component family the Studio uses, including controls and states outside the preview. Cover buttons, links, view switches, menus, fields, selection controls, sliders, badges, panels, tables, and evidence views where present. Share treatments for equivalent controls across views.
3. Link a working view or Elements reference that shows the theme in use. Check the normal entry on phone and desktop in each supported mode. Cover readable text, hover, focus, selected and disabled states, and motion in both directions with reduced-motion support.
4. [Design](DESIGN.md) and [Operations](OPERATIONS.md) define the project's capabilities, relationships and workflow. Apply the shared patterns for [working views](https://github.com/kengz/chief/blob/main/ref/studio/README.md#working-views) and [visualization](https://github.com/kengz/chief/blob/main/ref/studio/README.md#visualization) to their presentation. Keep the project's evidence, meanings and units in its working examples.

## Views

| View | What it shows | Work it supports |
|---|---|---|
| Institution | Institution, Roles and Operations for the whole project | Read the workflows and follow a title to its working view when available |
| Operations or Operator | Actual workflow state, inputs, outputs, errors and recovery | Run, inspect or retry an authorized import |
| Product or Design Workspace | The actual product experience or the workspace where a design is made | In this example, apply filters and read the dashboard’s counts and trends |

1. Keep the same work item, revision, run, evidence and permissions as people move across views. Link adjacent views through that shared identity.
2. Apply the same role-scoped access checks to human and agent actions. The views can offer different actions for their users. The shared service decides which actions each actor may take.
3. Show real inputs, actions and results in their working Studio views. Choose a graph, animation, control or other visual that fits the work. Keep source details accessible from the result and follow the [shared motion standard](https://github.com/kengz/chief/blob/main/ref/studio/README.md#motion).

## Institution

1. **Roles** shows the project teams, accountable roles and their expertise.
2. **Operating Map** uses the [shared renderer](https://github.com/kengz/chief/blob/main/ref/studio/OperatingMap.tsx) with the project’s roles and workflows.
    1. Show Institution, Roles and Operations in that order. Use lanes for parallel workflows, draw connectors for actual handoffs and feedback, and nest groups and specialties under their stage.
    2. Number the ordered stages in each workflow `01`, `02`, `03` and so on. Place the number before the stage name and use the same number in the corresponding Studio stage view. Start each parallel workflow at `01`. Derive the number from the shared stage order and keep links tied to the stage's stable identity.
    3. Set stage numbers in the project's accent color with `0.875rem` semibold tabular type. Use the shared `1.875rem` leading gutter and align the number to the title's first line. Keep the number free of link decoration. Align wrapped titles and descriptions with the title.
    4. Keep parallel lanes side by side and fit them within the phone width when readable. When wider lanes need local horizontal scrolling, fade only the edge with more content. Let the project's work determine the lanes and groups it needs.
3. Use one title and one short description for each map entry. Link the title directly to its corresponding working Studio view when one exists. Use plain text for other titles. Keep the same reading layout on ordinary entry, Back and reload. Put status, methods, evidence and controls in the working view.
4. From ordinary entry at phone and desktop widths, check wrapping, handoffs and the reading order. Verify that plain titles leave the page as it is and linked titles open the exact Studio view. Use Back and reload to check that the same row stays in view.

## Entry and use

1. Link the Studio entry point and describe how to open each view. Identify the revision and who can inspect results or take actions.
2. Use the [Operating Map](OPERATIONS.md#operating-map) to find the import work item. In Operator, open its run to inspect the input version and validation result. An authorized operator or agent can retry a failed import through the same operation.
3. Open Product and verify that its displayed counts and trends use the published dataset version from that run.

## Check parity

1. Open the same work item and revision under the same authorized role as a person and an agent. Compare the state and evidence they see, and check that both can run the same permitted action.
2. Repeat with a read-only role. Verify that both can inspect the result and that the shared service rejects a retry for either.
3. Keep live work assignments in `records/WORK_LIST.md` and decisions and evidence in `records/`. Connect the view’s run and revision to those records through the shared service.
