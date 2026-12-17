import type { CaseStudy } from "../types/case-study";
import {
  BulletList,
  Callouts,
  Card,
  DataTable,
  DemoVideo,
  Figure,
  FlowPanels,
  Paragraph,
  Split,
  Steps,
} from "../components/case-study/blocks";
import demoVideo from "../assets/case-studies/ai-commerce-agent/demo.mp4";
import demoPoster from "../assets/case-studies/ai-commerce-agent/demo-poster.jpg";
import ArchitectureDiagram from "./ai-commerce-agent/ArchitectureDiagram";

const aiCommerceAgent: CaseStudy = {
  meta: ["Solo · design & engineering", "TradieCart", "Next.js · TypeScript", "Vercel AI SDK · MCP", "AWS Bedrock"],
  lede: (
    <>
      A multi-agent assistant I built for TradieCart customers. It answers technical product questions from datasheets,
      looks up orders and shipments, and creates carts.
    </>
  ),
  media: (
    <DemoVideo
      src={demoVideo}
      poster={demoPoster}
      aspectRatio="1280 / 732"
      label="Screen recording: a customer asks the Technical agent for the coverage of Ardex X18 Tile Adhesive. The assistant answers with coverage for walls and floors and cites two datasheets; opening one shows the PDF beside the chat."
      caption="# 21s demo · a technical question, with the source PDF open beside the chat"
    />
  ),
  sections: [
    {
      id: "problem",
      content: (
        <Split>
          <div>
            <h2 className="cs-h2">Background</h2>
            <Paragraph>The store has 10,000+ products and about 50,000 pages of datasheets.</Paragraph>
            <Paragraph strong>
              The support team was receiving too many customer calls. I built the assistant to reduce those calls and to
              increase sales through the store.
            </Paragraph>
          </div>
          <Card title="goals">
            <BulletList
              items={[
                "Answer technical questions and link to the source datasheet.",
                "Find products and create a cart.",
                "Show signed-in customers their own orders and shipments.",
              ]}
            />
          </Card>
        </Split>
      ),
    },
    {
      id: "architecture",
      title: "System overview",
      intro: (
        <>
          The assistant is a Next.js app that runs on its own subdomain and can also be embedded in the store. It reads
          and writes store data through an MCP server, and searches datasheets through a Bedrock Knowledge Base.
        </>
      ),
      content: (
        <>
          <Figure label="Architecture: the customer reaches the AI app, which checks the store session, runs separate Technical and Sales agents and a deep search subagent, and connects to the store through an MCP server and to datasheets through a Bedrock Knowledge Base kept in sync from S3 by Lambda. Chats are saved in PostgreSQL, models run on Bedrock and OpenAI, and PostHog records LLM traces.">
            <ArchitectureDiagram />
          </Figure>
          <div className="cs-spaced">
            <DataTable
              columns={["MCP tool", "what it returns", "needs sign-in"]}
              rows={[
                [{ text: <code>get-orders</code> }, "The customer's orders", "yes"],
                [{ text: <code>get-shipments</code> }, "Shipment details and progress", "yes"],
                [{ text: <code>get-customers</code> }, "The customer's profile", "yes"],
                [{ text: <code>create-cart</code> }, "A cart built from the conversation", "no, guests can use it"],
              ]}
              caption="a selection of the tools"
            />
          </div>
        </>
      ),
    },
    {
      id: "auth",
      title: "Authentication and customer data",
      intro: (
        <>
          The assistant reuses the store's session, so customers do not sign in twice. Code reads the user ID from that
          session and passes it to the tools.
        </>
      ),
      content: (
        <>
          <Steps
            steps={[
              { title: "Sign in", body: "The store sets a session cookie on the shared parent domain." },
              {
                title: "Look up",
                body: "The AI app matches the cookie to a session, with read-only database access.",
              },
              { title: "Attach ID", body: "Code adds the user ID from the session to each customer tool call." },
              { title: "Fetch", body: "The tool returns that customer's records." },
            ]}
          />
          <Callouts
            items={[
              {
                question: "user ID",
                answer:
                  "The model does not set the user ID and cannot change it. I did this so that a chat message cannot be used to request another customer's data.",
              },
              {
                question: "guests",
                answer:
                  "Guests can ask questions and create a cart. Their chats are not saved. Orders, shipments and profiles need a signed-in session.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "agents",
      title: "Agent structure",
      intro: "The first version was a single agent. I split it after the system prompt grew too long.",
      content: (
        <>
          <FlowPanels
            panels={[
              {
                title: "before",
                tone: "bad",
                body: "One agent had the instructions for both sales and technical questions. The long system prompt added noise to the context, and answer quality dropped earlier in a chat.",
              },
              {
                title: "after",
                tone: "good",
                body: "Technical and Sales are separate agents, each with its own instructions. A subagent reads the datasheets in its own context.",
              },
            ]}
          />
          <div className="cs-spaced">
            <DataTable
              columns={["other parts", "what it does"]}
              rows={[
                ["Summarisation", "Condenses earlier messages once a chat grows large"],
                ["Model routing", "Runs subagents on faster models"],
                ["Provider fallback", "Switches to OpenAI if the primary provider fails"],
              ]}
            />
          </div>
        </>
      ),
    },
    {
      id: "retrieval",
      title: "Datasheet sync",
      intro:
        "The datasheets are stored in S3. A change in S3 triggers an update of the knowledge base, so there is no manual sync step.",
      content: (
        <Steps
          steps={[
            { title: "Upload", body: "A datasheet is added or changed in S3." },
            { title: "Trigger", body: "The change invokes a Lambda function." },
            {
              title: "Re-sync",
              body: "Lambda starts a knowledge base update, which chunks and embeds the content.",
            },
            { title: "Cite", body: "Answers link to the PDF, which opens beside the chat." },
          ]}
        />
      ),
    },
    {
      id: "debugging",
      title: "Missed answers in retrieval",
      intro:
        "The top search result sometimes did not contain the answer. I added a deep search subagent to handle this.",
      content: (
        <>
          <FlowPanels
            panels={[
              {
                title: "before",
                tone: "bad",
                flow: ["question", "top result", "answer missing", "model guesses"],
                highlight: [2, 3],
                body: "The result looked relevant, and the model answered from its own knowledge or hallucinated.",
              },
              {
                title: "after",
                tone: "good",
                flow: ["question", "deep search", "read results", "cited answer"],
                body: "A deep search subagent goes through the retrieved content to find the answer before the assistant replies.",
              },
            ]}
          />
          <Callouts
            items={[
              {
                question: "evaluation",
                answer:
                  "I built a fixed test set from common customer questions. An evaluation harness replays it when a prompt or model changes.",
              },
              {
                question: "tracing",
                answer: "PostHog records prompts, tool calls, cost, latency and customer feedback in production.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "result",
      title: "Effect on support and carts",
      content: (
        <FlowPanels
          panels={[
            {
              title: "support",
              tone: "good",
              body: "Support calls dropped significantly as customers started using the assistant for common questions.",
            },
            {
              title: "carts",
              tone: "good",
              body: "We traced the carts created through the assistant. They grew by around 20% over about three months, which also contributed to sales.",
            },
          ]}
        />
      ),
    },
    {
      id: "lessons",
      title: "Observations",
      content: (
        <BulletList
          items={[
            "A search result could be relevant to the question and still not contain the answer. Reading through the results before replying addressed this.",
            "Splitting the work between agents helped more than adding instructions to one prompt.",
            "The model decides which tool to call, and the session decides whose data is returned. Keeping these separate meant access did not depend on the prompt.",
            "Common customer questions worked as a test set for checking prompt and model changes.",
          ]}
        />
      ),
    },
  ],
};

export default aiCommerceAgent;
