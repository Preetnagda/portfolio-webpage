import BoxDiagram from "../../components/case-study/BoxDiagram";

// Event flow: store, webhook and poll inputs → one SQS queue → Processor → DynamoDB / store.
export default function FlowDiagram() {
  return (
    <BoxDiagram
      width={960}
      height={330}
      boxes={[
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
      ]}
      edges={[
        "M160 62H480V113",
        "M160 162H213",
        "M215 262H162",
        "M355 162H413",
        "M355 262H385V190H413",
        "M480 209V248",
        "M545 162H603",
        "M745 150H775V102H803",
        "M745 174H775V222H803",
      ]}
    />
  );
}
