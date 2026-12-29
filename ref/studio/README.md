# Shared Studio

1. Start with the [Studio template](../institution/STUDIO.md). Give the project one Studio with an Institution view and the working views its workflows need. Share navigation, evidence and role-scoped access across those views. Use the [browser stack, interface and delivery standards](../../.agents/skills/general-software-work/SKILL.md) and the [Studio design system](#design-system). Record the project’s build, test and preview commands in its Studio document.
2. Copy [OperatingMap.tsx](OperatingMap.tsx) and [operating-map.css](operating-map.css) together from one pinned Chief commit into the project’s browser source. Import this renderer from the ordinary Studio navigation. Record the source revision in the project’s Studio document and update both files together. Keep the local files identical to the pinned source so a project builds from its own checkout.
3. The adapter supplies the five Institution layers, roles, numbered workflows, specialty groups and actual handoffs. Show a title and one short description per row. Supply an `href` only when the title opens the corresponding working Studio view. Plain titles and their descriptions stay visible from entry. Work, live status, controls and long evidence live in the working view.
4. Give nodes unique identities within each diagram. Set `anchorId` to preserve a prior anchor, and resolve older aliases to that anchor in the adapter. Existing map routes can pass a stage, specialty or anchor as a reading position. When the Studio handles navigation, use `onNavigate` to retain the originating row for Back and reload.
5. Theme the map with `--studio-map-background`, `--studio-map-surface`, `--studio-map-ink`, `--studio-map-muted`, `--studio-map-line`, `--studio-map-accent` and `--studio-map-font`. Improve shared markup and behavior in Chief so all projects can adopt the same revision.
6. From ordinary Studio entry, check Institution, Roles and Operations on phone and desktop. Confirm that a plain title offers no action, a linked title opens its working view directly, and Back and reload restore the reading position. Check a real handoff and the parallel lanes. Keep lanes readable on phones, with no page-wide horizontal scroll. Where a diagram scrolls, verify the edge fades at both ends and that the last lane can fully come into view. Use the project’s existing preview checks and retain its ordinary rollback.

## Example Operating Map

This minimal map uses the fictional Data Dashboard reference. Provide the working route for **Review import** in the host app. The host owns routing, evidence selection and permission checks.

```tsx
import { OperatingMap, type OperatingMapModel } from "./OperatingMap";

const model: OperatingMapModel = {
  layers: [
    { id: "mandate", title: "Mandate", description: "Deliver verified counts." },
    { id: "roles", title: "Roles", description: "Name the next owner." },
    { id: "knowledge", title: "Knowledge", description: "Keep checks reproducible." },
    { id: "operations", title: "Operations", description: "Follow the import workflow." },
    { id: "studio", title: "Studio", description: "Inspect inputs and results." },
  ],
  lead: { id: "lead", title: "Project Lead" },
  teams: [
    { id: "data", title: "Data", roles: [{ id: "intake", title: "Data intake" }] },
    { id: "review", title: "Review", roles: [{ id: "quality", title: "Verifier" }] },
  ],
  roleHandoffs: [{ from: "lead", to: "data" }, { from: "lead", to: "review" }],
  workflows: [{
    id: "import",
    title: "Dataset import",
    stages: [
      {
        id: "validate",
        title: "Validate CSV",
        description: "Check the approved fixture.",
        specialties: [{ id: "schema", title: "Schema", description: "Check column types." }],
      },
      {
        id: "review-import",
        title: "Review import",
        description: "Reconcile totals against the fixture.",
        href: "/studio/import",
        specialties: [],
      },
    ],
  }],
  handoffs: [{ from: "validate", to: "review-import" }],
};

export function DashboardMap() {
  return <OperatingMap model={model} />;
}
```

## Design system

Chief maintains the shared design system. Studio Engineering owns each project's interaction design, theme, components, and adoption checks. [Operations](../institution/OPERATIONS.md#operating-map) owns the workflows and handoffs. Specialty owners supply evidence and its limits. The [shared software skill](../../.agents/skills/general-software-work/SKILL.md) defines the browser stack and how to seed a project.

### Frontend design standards

1. **Compose with a grid system.** Use alignment, spacing, and scale to show what belongs together and what matters most. Line up related headings, controls, and plot areas. When plots share a clock, align their time scales, markers, and scrubber. [Apple’s layout guidance](https://developer.apple.com/design/human-interface-guidelines/layout)

2. **Apply Dieter Rams’s principles of good design.** Make the interface useful, understandable, and unobtrusive. Care about every detail and use as little design as possible. When adding something, reconsider the whole composition. Say each thing once and remove repeated headings, labels, readouts, and controls. [Dieter Rams’s ten principles](https://www.vitsoe.com/us/about/good-design)

3. **Make the work effortless to understand.** Do the work of organizing information for the user. Make the main subject obvious, show the evidence that belongs with it, and make any necessary action easy to find and predict. **Carry the design through every state.** Preserve the visual hierarchy and the relationships that make the view clear as people select, inspect, or resize it.
    1. Put essentials in view by default. Reveal further detail beside the subject so people can keep their place.
    2. Use familiar controls, one per action, where their effect is clear. Remove button banks, avoidable dropdowns, and links or view changes that make people hunt for information that belongs here. [Apple on simplicity, familiarity, and craft](https://developer.apple.com/videos/play/wwdc2026/250/)

### Visual language

1. Use **Linear-style UI** as the shared Studio direction. Use clear sans-serif typography, consistent spacing, quiet navigation, and thin borders. Give the work, evidence, or user task the main surface. [Linear’s design reference](https://linear.app/now/how-we-redesigned-the-linear-ui)
2. Build light and dark themes from the same component patterns and semantic tokens for canvas, surface, text, borders, accent, focus, and status. Change a token where its purpose is shared and use a component variant where its behavior is shared. Set each mode’s colors deliberately. Keep text and control states readable, with restrained gradients, highlights, and inset shading where they help people recognize a surface or control. Keep rails and sliders recessed with a light edge. [USWDS design tokens](https://designsystem.digital.gov/design-tokens/)
3. When expanding an approved preview, carry its theme roles through the whole Studio in each supported mode. Extend the matching component or variant to surfaces and states the preview did not show, including lower-page cards, secondary controls, open menus and evidence markers. Make selection, focus, and status identifiable through a label, check, thumb position, or other visible cue in addition to color. Follow [Motion](#motion) for opening, closing, interruptions, and reduced motion.
4. Use the project's approved theme and working visual reference for its palette and finishes. Reserve colors with domain meaning for the work they explain. A neutral frame can let distinct colors carry measured magnitudes and warnings.
5. Show each reused component in a working view or component reference. Include its meaningful states, such as idle, selected, open, disabled, loading, missing, or failed. Use the same component and state names in the reference and in the product.

6. Distinguish group headings, numbered panels and subordinate viewer or chart titles through a consistent type hierarchy. Use the theme accent for panel identity and selection, with a non-color selection cue. Keep selected tree rows the same size as other rows. Reuse one compact hierarchy and one control pattern for the same interaction.

### Working views

1. Start with the decision the person needs to make and the evidence they need to make it. Make that evidence and its primary action easy to find from the normal entry. Put supporting comparisons and methods where the person can reach them from the result.
2. A visual redesign changes presentation. The project’s Design and Operations define the capabilities, permitted actions, source entities and recorded relationships it presents. Keep those meanings and the ability to select, inspect and return to the same subject and evidence. Show the relationships the source records. A trial list or comparison stays distinct from revision ancestry.
3. Give each navigation level and primary control one home. Keep global destinations in the header, stage selection in the workflow, and evidence controls next to the view they change. Follow the Operating Map for workflow names and use stable identities for routes. Back and reload restore the same context when the source is still available.
4. Use the first meaningful view to show the subject's current state and the most important evidence or limitation. Within evidence views, prioritize the selected event and let the engineer request a different view or finer detail. Review the entire screen so useful additions do not push the primary task out of view.
5. Name the event on a control that opens a saved comparison. In an import recovery view, lead with the recorded outcome and the validation limit that governed it. Put supporting count comparisons below.

6. Use full names at first sight and short forms on compact controls. Keep content discoverable within its owning panel.

7. In a 3D inspection view, start each rotation around the visible surface under the current canvas center, including after pan or zoom, and hold that point through the gesture. If the center is empty, retain the previous depth along the center ray. A preset sets the starting frame only. Check mouse, touch and keyboard rotation after pan and zoom, including empty space, without changing the view or selected evidence.

### Motion

1. Keep the shared header and unchanged content steady. Transition from the current visible state when an element appears, moves, resizes or leaves. A second action can interrupt from that state.
2. Start with about 140 ms for control feedback, 150 ms for a view switch and 180 ms with easing for an explainer. Adjust to the work. Use longer timing for evidence playback when it helps the viewer follow the sequence.
3. Apply the treatment to menus, panels, tables and view changes as well as visualizations. Test both directions, interrupted transitions, focus and reduced motion. With reduced motion enabled, settle immediately and preserve the same content and actions.
4. Use interface motion to show what changed or where it went. Keep the playback or simulation clock independent from interface transitions. Preserve the selected event when a camera, layer or layout changes. [Carbon motion guidance](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview)

### Visualization

1. Give each view one question. Choose the visual form that answers it. Use a spatial view to locate a result, a trace to inspect change over time, and a paired view to compare a decision. Put the concise result, units and legend next to the evidence. Offer the values and key finding in readable text and make inspection usable without hover. [USWDS data visualizations](https://designsystem.digital.gov/components/data-visualizations/) [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
2. Keep views of the same event synchronized by subject, revision, case and sample. Use the same scale and units for like comparisons, or clearly show each scale when it differs. Preserve the selected evidence when changing perspective. When samples or frames are absent, show a gap or identify the nearest available pose and its time.
3. Use perceptually ordered color for quantities that go from low to high. Center a diverging scale on a value with a defined meaning, such as zero for a signed load. Pair color with visible labels, markers or patterns. Distinguish the different quantities in a scene, such as contact force, surface pressure and stress within a part. [Crameri and colleagues on scientific color](https://pubmed.ncbi.nlm.nih.gov/33116149/)
4. Mark estimates, assumptions and unavailable fields at the point of use. Keep the result linked to its evidence and the action or comparison it informs. Give precise details on demand when they help make the decision.
5. In the sample dashboard, selecting an import event keeps the same dataset version and time in the trace and event detail. Switching back returns to that event even when the displayed summary spans a wider period.

6. Center replayed subjects under their full names and use matched framing for comparable views. Check that framing and scale stay settled through playback unless the viewer changes them. Keep labeled readout rows in fixed positions at rest and during playback. Match quantitative colors to a declared legend; distinguish exact zero, small nonzero values and missing evidence. Check each state against the source.

### Shared patterns

1. Reuse a shared component or pattern for equivalent work. Keep a working example with the shared source so teams can see the same behavior and adopt the same version.
2. When a project improves something other Studios use, fold the reusable part and its working example into the shared reference. Keep domain-specific rules, data and palette choices in the project Studio document. [GOV.UK contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/)
