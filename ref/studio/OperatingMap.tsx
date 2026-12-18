import { useId, useLayoutEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import "./operating-map.css";

export type MapLink = { label: string; href: string; id?: string };
type Named = { id: string; title: string; description?: string; href?: string; anchorId?: string };
type Specialty = Named & { description: string };
type Stage = Named & {
  specialties: Specialty[];
  specialtyGroups?: (Named & { specialties: Specialty[] })[];
};
type Handoff = { from: string; to: string; kind?: "feedback" };

export type OperatingMapModel = {
  layers: Named[];
  lead: Named;
  teams: (Named & { roles: Named[] })[];
  workflows: (Named & { stages: Stage[] })[];
  handoffs: Handoff[];
  roleHandoffs?: Handoff[];
};

export type MapSelection = { stage?: string; specialty?: string; anchorId?: string };

type Props = {
  model: OperatingMapModel;
  selection?: MapSelection;
  visible?: boolean;
  focusOnSelection?: boolean;
  onNavigate?: (event: MouseEvent<HTMLAnchorElement>, link: MapLink) => void;
};

function DiagramViewport({ label, children }: { label: string; children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const scroll = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const viewport = frame.current!;
    const scroller = scroll.current!;
    const grid = scroller.firstElementChild!;
    function updateEdges() {
      const remaining = scroller.scrollWidth - scroller.clientWidth;
      const offset = Math.abs(scroller.scrollLeft);
      const overflows = scroller.clientWidth > 0 && remaining > 1;
      viewport.toggleAttribute("data-more-start", overflows && offset > 1);
      viewport.toggleAttribute("data-more-end", overflows && offset < remaining - 1);
    }
    const observer = new ResizeObserver(updateEdges);
    observer.observe(scroller);
    observer.observe(grid);
    scroller.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", updateEdges);
    };
  }, []);

  return <div className="studio-map-viewport" ref={frame}>
    <div className="studio-map-scroll" ref={scroll} tabIndex={0} role="region" aria-label={label}>
      {children}
    </div>
  </div>;
}

function Handoffs({ edges, layout }: { edges: Handoff[]; layout: "roles" | "workflow" }) {
  const svg = useRef<SVGSVGElement>(null);
  const tip = useId();
  useLayoutEffect(() => {
    const picture = svg.current!;
    const graph = picture.parentElement!;
    const nodes = new Map(Array.from(graph.querySelectorAll<HTMLElement>("[data-map-node]"),
      node => [node.dataset.mapNode!, node]));
    function draw() {
      const frame = graph.getBoundingClientRect();
      if (frame.width === 0) return;
      const paths: SVGPathElement[] = [];
      for (const edge of edges) {
        const from = nodes.get(edge.from);
        const to = nodes.get(edge.to);
        if (!from || !to) continue;
        const a = from.getBoundingClientRect();
        const b = to.getBoundingClientRect();
        const aX = a.left - frame.left;
        const bX = b.left - frame.left;
        const aBottom = a.bottom - frame.top;
        const bTop = b.top - frame.top;
        const aMid = aBottom - a.height / 2;
        const bMid = bTop + b.height / 2;
        let edgePath: string;
        if (layout === "roles" && (from.matches(".studio-map-role") || to.matches(".studio-map-role"))) {
          const rail = Math.min(aX, bX) - 8;
          edgePath = `M${aX} ${aMid} H${rail} V${bMid} H${bX}`;
        } else if (layout === "roles") {
          const middle = (aBottom + bTop) / 2;
          edgePath = `M${aX + a.width / 2} ${aBottom} V${middle} H${bX + b.width / 2} V${bTop}`;
        } else if (from.parentElement === to.parentElement && from.nextElementSibling === to) {
          const axis = Number.parseFloat(getComputedStyle(from, "::before").left);
          edgePath = `M${aX + axis} ${aBottom} V${bTop}`;
        } else {
          const right = aX < bX;
          const start = right ? aX + a.width : aX;
          const end = right ? bX : bX + b.width;
          const rail = aX === bX ? aX - 9 : start + (right ? 10 : -10);
          edgePath = `M${start} ${aMid} H${rail} V${bMid} H${aX === bX ? bX : end}`;
        }
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.dataset.from = edge.from;
        path.dataset.to = edge.to;
        if (edge.kind === "feedback") path.classList.add("feedback");
        path.setAttribute("d", edgePath);
        path.setAttribute("marker-end", `url(#${tip})`);
        paths.push(path);
      }
      picture.querySelector("g")?.replaceChildren(...paths);
    }
    const observer = new ResizeObserver(draw);
    observer.observe(graph);
    for (const node of nodes.values()) observer.observe(node);
    draw();
    return () => observer.disconnect();
  }, [edges, layout, tip]);

  return <svg ref={svg} className="studio-map-edges" aria-hidden="true">
    <defs><marker id={tip} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M1 1 L7 4 L1 7 Z" />
    </marker></defs>
    <g />
  </svg>;
}

function number(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function OperatingMap({ model, selection = {}, onNavigate, visible = true, focusOnSelection = true }: Props) {
  const root = useRef<HTMLElement>(null);
  const stages = model.workflows.flatMap(workflow => workflow.stages);
  const allSpecialties = (stage: Stage) => [stage, ...(stage.specialtyGroups ?? [])].flatMap(group => group.specialties);
  const activeStage = stages.find(stage => stage.id === selection.stage);
  const activeSpecialty = activeStage && allSpecialties(activeStage).find(specialty => specialty.id === selection.specialty);
  const stageId = (stage: Stage) => stage.anchorId ?? "stage-" + stage.id;
  const specialtyId = (stage: Stage, specialty: Specialty) =>
    specialty.anchorId ?? `specialty-${encodeURIComponent(stage.id)}:${encodeURIComponent(specialty.id)}`;
  const targetId = selection.anchorId ??
    (activeStage && (activeSpecialty ? specialtyId(activeStage, activeSpecialty) : stageId(activeStage)));

  useLayoutEffect(() => {
    if (!visible || !focusOnSelection || !targetId) return;
    const target = document.getElementById(targetId);
    if (!target || !root.current?.contains(target)) return;
    const focus = () => {
      target.focus({ preventScroll: true });
      const rect = target.getBoundingClientRect();
      const laneViewport = target.closest(".studio-map-scroll")?.getBoundingClientRect();
      const left = Math.max(0, laneViewport?.left ?? 0);
      const right = Math.min(window.innerWidth, laneViewport?.right ?? window.innerWidth);
      if (rect.top < 72 || rect.bottom > window.innerHeight || rect.left < left || rect.right > right)
        target.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    };
    focus();
    // Give history restoration the first frame. Keep the selection visible if that scroll hid it.
    const first = requestAnimationFrame(() => {
      if (document.activeElement === target || document.activeElement === document.body) focus();
    });
    return () => cancelAnimationFrame(first);
  }, [focusOnSelection, targetId, visible]);

  function title(item: Named, anchorId = item.anchorId) {
    const { href } = item;
    if (href) return <a className="studio-map-title" id={anchorId} href={href}
      onClick={event => onNavigate?.(event, { label: item.title, href, id: anchorId })}>{item.title}</a>;
    return <span className="studio-map-title" id={anchorId} tabIndex={anchorId ? -1 : undefined}>{item.title}</span>;
  }

  function specialtyRow(stage: Stage, specialty: Specialty) {
    return <article className="studio-map-specialty" key={specialty.id} data-specialty={specialty.id}>
      <h5>{title(specialty, specialtyId(stage, specialty))}</h5>
      <p>{specialty.description}</p>
    </article>;
  }

  return <main ref={root} className="studio-operating-map" aria-labelledby="map-heading" hidden={!visible}>
    <h1 id="map-heading" tabIndex={-1}>Operating Map</h1>
    <section aria-labelledby="map-institution">
      <h2 id="map-institution" tabIndex={-1}>Institution</h2>
      <ol className="studio-map-layers">
        {model.layers.map((layer, index) => <li key={layer.id}>
          <span className="studio-map-number" aria-hidden="true">{number(index)}</span>
          <div>
            <h3>{title(layer)}</h3>
            {layer.description && <p>{layer.description}</p>}
          </div>
        </li>)}
      </ol>
    </section>
    <section aria-labelledby="map-roles">
      <h2 id="map-roles" tabIndex={-1}>Roles</h2>
      <DiagramViewport label="Role diagram">
        <div className="studio-map-grid studio-map-teams" style={{ "--studio-map-lanes": Math.max(1, model.teams.length) } as CSSProperties}>
          <Handoffs edges={model.roleHandoffs ?? []} layout="roles" />
          <div className="studio-map-card studio-map-lead" data-map-node={model.lead.id}>
            <h3>{title(model.lead)}</h3>
            {model.lead.description && <p>{model.lead.description}</p>}
          </div>
          {model.teams.map(team => <div key={team.id} className="studio-map-card" data-map-node={team.id}>
            <h3>{title(team)}</h3>
            {team.description && <p>{team.description}</p>}
            {team.roles.map(role => <div key={role.id} className="studio-map-role" data-map-node={role.id}>
              <h4>{title(role)}</h4>
              {role.description && <p>{role.description}</p>}
            </div>)}
          </div>)}
        </div>
      </DiagramViewport>
    </section>
    <section aria-labelledby="map-operations">
      <h2 id="map-operations" tabIndex={-1}>Operations</h2>
      <DiagramViewport label="Workflow diagram">
        <div className="studio-map-grid studio-map-workflows"
          style={{ "--studio-map-lanes": Math.max(1, model.workflows.length) } as CSSProperties}>
          <Handoffs edges={model.handoffs} layout="workflow" />
          {model.workflows.map(workflow => <div className="studio-map-lane" key={workflow.id} data-map-lane={workflow.id}>
            <h3>{title(workflow)}</h3>
            {workflow.description && <p className="studio-map-lane-summary">{workflow.description}</p>}
            {workflow.stages.map((stage, index) => <div key={stage.id} className="studio-map-card studio-map-stage" data-map-node={stage.id}>
              <h4>
                <span aria-hidden="true" className="studio-map-number">{number(index)}</span>
                {title(stage, stageId(stage))}
              </h4>
              {stage.description && <p>{stage.description}</p>}
              {stage.specialties.map(specialty => specialtyRow(stage, specialty))}
              {stage.specialtyGroups?.map(group => <div key={group.id} role="group" aria-label={group.title}>
                <p className="studio-map-specialty-group"><strong>{title(group)}</strong></p>
                {group.description && <p className="studio-map-specialty-group">{group.description}</p>}
                {group.specialties.map(specialty => specialtyRow(stage, specialty))}
              </div>)}
            </div>)}
          </div>)}
        </div>
      </DiagramViewport>
    </section>
  </main>;
}
