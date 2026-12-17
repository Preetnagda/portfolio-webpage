import type { CaseStudy } from "../types/case-study";
import {
  BulletList,
  Callouts,
  DataTable,
  Figure,
  FlowChain,
  Labelled,
  Note,
  Paragraph,
  Screenshot,
  Steps,
} from "../components/case-study/blocks";
import chatScreenshot from "../assets/case-studies/medicinal-flora-chatbot/chat.webp";
import ArchitectureDiagram from "./medicinal-flora-chatbot/ArchitectureDiagram";

const medicinalFloraChatbot: CaseStudy = {
  meta: [
    "My role: API & cloud deployment",
    "University team project",
    "Python · FastAPI · LangServe",
    "LangChain · Bedrock · pandas",
    "Docker · ECR · ECS Fargate",
  ],
  lede: (
    <>
      A chatbot API for the Medicinal Flora of Australia platform. Claude on AWS Bedrock writes pandas queries, the API
      runs them over the research datasets, and the answer is written from the results.
    </>
  ),
  media: (
    <Screenshot
      src={chatScreenshot}
      width={1739}
      height={988}
      alt="The Medicinal Flora assistant answering “Describe the chemistry of genus Acacia.” with 14 chemical classes, each with its type and subgroup, and a summary that Acacia spans alkaloids, terpenoids and phenolics."
      caption="# the chemistry of genus Acacia, answered from the recorded data"
    />
  ),
  sections: [
    {
      id: "problem",
      title: "Background",
      intro: (
        <>
          The platform already had search by genus, chemical class and customary use. A question that covered more than
          one of these, such as “therapeutic uses of the Myrtaceae”, took several searches and a manual join. The
          chatbot was added to answer these questions from the research data.
        </>
      ),
      content: (
        <DataTable
          columns={["dataset", "size", "contents"]}
          rows={[
            ["Taxonomy", "~5.8k rows", "Order, family, genus and species"],
            ["Medicinal usage", "~780 records", "Customary uses by genus"],
            ["Chemistry", "~1.85k records", "Chemical classes by genus"],
          ]}
        />
      ),
    },
    {
      id: "architecture",
      title: "Request flow",
      intro: (
        <>
          The API runs as one container. It holds the agent and a Python sandbox with the three tables loaded, and it
          streams responses to the React frontend.
        </>
      ),
      content: (
        <>
          <Figure label="Architecture: the React frontend sends a question to the agent, which runs in a FastAPI and LangServe container on ECS Fargate. The agent sends the prompt and previous steps to Claude on AWS Bedrock and receives the next action. It runs pandas code in a Python sandbox holding the three tables, and streams the response back to the frontend.">
            <ArchitectureDiagram />
          </Figure>
          <Callouts
            items={[
              {
                question: "what the model sees",
                answer:
                  "The prompt includes a two-row sample of each table, which shows the model the column names and format. The generated code runs against the full tables, so the answer is based on query results.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "agent-loop",
      title: "Agent loop",
      intro: "The agent follows a reason-and-act loop. The model returns one JSON action per turn.",
      content: (
        <>
          <Steps
            steps={[
              { title: "Thought", body: "The model plans the next step from the question and past results." },
              { title: "Action", body: "It returns JSON with pandas code and a plain-English summary." },
              { title: "Run", body: "The sandbox runs the code on the full tables." },
              { title: "Observation", body: "The result goes back to the model as text." },
            ]}
          />
          <Note>
            These steps repeat up to 25 times. The final answer is plain text without code terms, and it describes its
            sources in domain words.
          </Note>
        </>
      ),
    },
    {
      id: "fixes",
      title: "Problems and fixes",
      intro: "Most of the work went into making the agent reliable.",
      content: (
        <DataTable
          columns={["problem", "fix"]}
          rows={[
            [
              "Raw DataFrames from the sandbox crashed the message validator and the stream encoder.",
              "I wrapped the tool so every result is converted to text before it is returned.",
            ],
            [
              "The model sometimes returned output the parser could not read.",
              "I tightened the JSON format in the prompt and let the executor recover from parse errors.",
            ],
            [
              "Joining tables dropped genera that were missing from the taxonomy data, with no error.",
              "The prompt asks for outer joins and a row-count check against the source table.",
            ],
            [
              "Answers went beyond the data, or onto unrelated topics.",
              "The prompt limits answers to the data and asks for assumptions to be stated. Other questions get a fixed refusal that points to search.",
            ],
            [
              "Long chats increased the prompt size and the cost.",
              "The history is trimmed to the system prompt and the last 5 messages.",
            ],
            [
              "The API exposed more endpoints than the app needed.",
              "I disabled the unused LangServe endpoints and restricted CORS to the site's origin.",
            ],
          ]}
        />
      ),
    },
    {
      id: "deployment",
      title: "Deployment",
      intro: "The API is deployed as a Docker container on ECS Fargate, which meant there were no servers to manage.",
      content: (
        <>
          <FlowChain steps={["poetry lock", "Docker build", "Amazon ECR", "ECS Fargate :8080"]} tone="good" />
          <Callouts
            items={[
              {
                question: "build",
                answer: (
                  <>
                    The lock file keeps the image consistent with the project file. The image is built for{" "}
                    <code>linux/amd64</code>, including when the build runs on a Mac.
                  </>
                ),
              },
              {
                question: "configuration",
                answer: "The model ID, Bedrock region and allowed origin are read from environment variables.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "lessons",
      title: "Observations",
      content: (
        <>
          <BulletList
            items={[
              "Having the model compute answers from the tables kept them grounded in the data more than prompting did.",
              "Several agent failures happened where one component passed data to another. Returning plain text from the tool fixed the DataFrame crashes.",
              "The container image had to be built for the CPU architecture it runs on, which was different from my laptop's.",
            ]}
          />
          <div className="cs-spaced">
            <Labelled title="team">
              <Paragraph>
                Built with Reuben Nazareth, Yuan Sheng and Bowen Li. The team built the chatbot's React frontend, and
                teammates wrote the test suite and the answer evaluation. The platform's search and graph views came
                from an earlier cohort.
              </Paragraph>
            </Labelled>
          </div>
        </>
      ),
    },
  ],
};

export default medicinalFloraChatbot;
