import { useId } from "react";

export interface DiagramBox {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  /** Accent outline, e.g. the component the case study is about. */
  main?: boolean;
  /** Put the title at the top instead of centred, for a box that contains others. */
  container?: boolean;
}

export interface DiagramNote {
  x: number;
  y: number;
  text: string;
}

/**
 * Boxes joined by arrows, drawn as SVG in viewBox units. Wrap it in a <Figure>
 * whose label describes it, since the SVG itself is hidden from screen readers.
 */
export default function BoxDiagram({
  width,
  height,
  boxes,
  edges,
  notes = [],
}: {
  width: number;
  height: number;
  boxes: DiagramBox[];
  /** SVG path data for each arrow; the arrowhead is drawn at the end. */
  edges: string[];
  /** Small labels on arrows. */
  notes?: DiagramNote[];
}) {
  // Strip characters React ids may contain that aren't safe inside url(#…).
  const arrowId = `arrow-${useId().replace(/[^\w-]/g, "")}`;
  return (
    <svg className="cs-svg" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" className="cs-svg-arrowhead" />
        </marker>
      </defs>
      {boxes.map((b) => {
        const cx = b.x + b.w / 2;
        const titleY = b.container ? b.y + 28 : b.y + b.h / 2 - 4;
        return (
          <g key={`${b.title}-${b.x}-${b.y}`}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx={b.main ? 8 : 6}
              className={b.main ? "cs-svg-box cs-svg-box-main" : "cs-svg-box"}
            />
            <text x={cx} y={titleY} className={b.main ? "cs-svg-title cs-svg-title-main" : "cs-svg-title"}>
              {b.title}
            </text>
            {b.sub && (
              <text x={cx} y={titleY + 20} className="cs-svg-sub">
                {b.sub}
              </text>
            )}
          </g>
        );
      })}
      <g className="cs-svg-edges">
        {edges.map((d) => (
          <path key={d} d={d} markerEnd={`url(#${arrowId})`} />
        ))}
      </g>
      {notes.map((n) => (
        <text key={n.text} x={n.x} y={n.y} className="cs-svg-note">
          {n.text}
        </text>
      ))}
    </svg>
  );
}
