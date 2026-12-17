import BoxDiagram from "../../components/case-study/BoxDiagram";

// React frontend ⇄ agent (in the ECS container) ⇄ Claude on Bedrock; the agent runs pandas in a sandbox below it.
export default function ArchitectureDiagram() {
  return (
    <BoxDiagram
      width={960}
      height={300}
      boxes={[
        { x: 280, y: 10, w: 370, h: 280, title: "ECS Fargate · FastAPI + LangServe", main: true, container: true },
        { x: 10, y: 64, w: 160, h: 72, title: "React frontend", sub: "cmfoa.info" },
        { x: 370, y: 64, w: 190, h: 72, title: "Agent", sub: "LangChain executor" },
        { x: 345, y: 204, w: 240, h: 68, title: "Python sandbox", sub: "taxonomy, usage, chemistry" },
        { x: 790, y: 64, w: 160, h: 72, title: "Claude", sub: "AWS Bedrock" },
      ]}
      edges={["M170 86H368", "M370 114H172", "M560 86H788", "M790 114H562", "M440 136V202", "M490 204V138"]}
      notes={[
        { x: 225, y: 78, text: "question" },
        { x: 225, y: 132, text: "stream_log" },
        { x: 720, y: 78, text: "prompt + steps" },
        { x: 720, y: 132, text: "next action" },
        { x: 388, y: 174, text: "pandas code" },
        { x: 518, y: 174, text: "result" },
      ]}
    />
  );
}
