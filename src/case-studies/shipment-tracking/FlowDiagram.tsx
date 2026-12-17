// Event flow: store, webhook and poll inputs → one SQS queue → Processor → DynamoDB / store.
// Styles: .cs-svg-* in case-study.css. Described for screen readers by the enclosing <Figure>.
const boxes: { x: number; y: number; w: number; h: number; title: string; sub: string; main?: boolean }[] = [
  { x: 10, y: 30, w: 150, h: 64, title: "Online store", sub: "new shipments" },
  { x: 10, y: 130, w: 150, h: 64, title: "Carriers", sub: "push updates" },
  { x: 10, y: 230, w: 150, h: 64, title: "Carriers", sub: "must be polled" },
  { x: 215, y: 130, w: 140, h: 64, title: "Webhook Lambda", sub: "verify, enqueue" },
  { x: 215, y: 230, w: 140, h: 64, title: "Poller Lambda", sub: "on a schedule" },
  { x: 415, y: 115, w: 130, h: 94, title: "SQS queue", sub: "buffer, retry" },
  { x: 415, y: 250, w: 130, h: 64, title: "Dead-letter", sub: "inspect, replay" },
  { x: 605, y: 130, w: 140, h: 64, title: "Processor", sub: "the only writer", main: true },
  { x: 805, y: 70, w: 145, h: 64, title: "DynamoDB", sub: "shipment state" },
  { x: 805, y: 190, w: 145, h: 64, title: "Online store", sub: "status changes" },
];

const edges = [
  "M160 62H480V113",
  "M160 162H213",
  "M215 262H162",
  "M355 162H413",
  "M355 262H385V190H413",
  "M480 209V248",
  "M545 162H603",
  "M745 150H775V102H803",
  "M745 174H775V222H803",
];

export default function FlowDiagram() {
  return (
    <svg className="cs-svg" viewBox="0 0 960 330" aria-hidden="true">
      <defs>
        <marker
          id="shipment-arrow"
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
        const top = b.y + b.h / 2;
        return (
          <g key={`${b.title}-${b.y}`}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx={b.main ? 8 : 6}
              className={b.main ? "cs-svg-box cs-svg-box-main" : "cs-svg-box"}
            />
            <text x={cx} y={top - 4} className={b.main ? "cs-svg-title cs-svg-title-main" : "cs-svg-title"}>
              {b.title}
            </text>
            <text x={cx} y={top + 16} className="cs-svg-sub">
              {b.sub}
            </text>
          </g>
        );
      })}
      <g className="cs-svg-edges">
        {edges.map((d) => (
          <path key={d} d={d} markerEnd="url(#shipment-arrow)" />
        ))}
      </g>
    </svg>
  );
}
