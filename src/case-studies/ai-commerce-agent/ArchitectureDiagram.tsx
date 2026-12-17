import BoxDiagram from "../../components/case-study/BoxDiagram";

// Customer → AI app (session check, Technical/Sales agents, deep search) → MCP server,
// session data and a Bedrock KB kept in sync from S3; chats, LLMs and traces below.
export default function ArchitectureDiagram() {
  return (
    <BoxDiagram
      width={960}
      height={540}
      boxes={[
        { x: 10, y: 75, w: 140, h: 64, title: "Customer", sub: "guest or signed in" },
        { x: 215, y: 20, w: 270, h: 365, title: "AI app · Next.js", main: true, container: true },
        { x: 245, y: 75, w: 210, h: 64, title: "Session check", sub: "resolves the user ID" },
        { x: 245, y: 185, w: 210, h: 64, title: "Technical | Sales", sub: "one agent per job" },
        { x: 245, y: 295, w: 210, h: 64, title: "Deep search subagent", sub: "reads the datasheets" },
        { x: 590, y: 75, w: 150, h: 64, title: "Session data", sub: "read-only" },
        { x: 590, y: 185, w: 150, h: 64, title: "MCP server", sub: "store tools" },
        { x: 800, y: 75, w: 150, h: 174, title: "Online store", sub: "e-commerce platform" },
        { x: 590, y: 295, w: 150, h: 64, title: "Bedrock KB", sub: "hybrid search" },
        { x: 800, y: 295, w: 150, h: 64, title: "Lambda", sub: "starts a re-sync" },
        { x: 800, y: 445, w: 150, h: 64, title: "S3", sub: "datasheet PDFs" },
        { x: 165, y: 445, w: 115, h: 64, title: "PostgreSQL", sub: "saved chats" },
        { x: 292, y: 445, w: 115, h: 64, title: "LLMs", sub: "Bedrock, OpenAI" },
        { x: 419, y: 445, w: 115, h: 64, title: "PostHog", sub: "LLM traces" },
      ]}
      edges={[
        "M150 107H243",
        "M455 107H588",
        "M800 107H742",
        "M350 139V183",
        "M350 249V293",
        "M455 217H588",
        "M740 217H798",
        "M455 327H588",
        "M800 327H742",
        "M875 445V361",
        "M240 385V443",
        "M350 385V443",
        "M460 385V443",
      ]}
      notes={[
        { x: 522, y: 97, text: "cookie" },
        { x: 537, y: 207, text: "user ID" },
        { x: 537, y: 317, text: "query" },
        { x: 922, y: 407, text: "on change" },
      ]}
    />
  );
}
