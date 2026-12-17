import type { CaseStudy } from "../types/case-study";
import {
  BulletList,
  Callouts,
  Card,
  Chips,
  DataTable,
  DemoVideo,
  Figure,
  FlowPanels,
  Labelled,
  Note,
  Paragraph,
  Split,
  Steps,
} from "../components/case-study/blocks";
import demoVideo from "../assets/case-studies/mcp-lab/demo.mp4";
import demoPoster from "../assets/case-studies/mcp-lab/demo-poster.jpg";
import ProcessDiagram from "./mcp-lab/ProcessDiagram";

const mcpLab: CaseStudy = {
  meta: [
    "Solo · design & engineering",
    "Jun – Dec 2026",
    "Electron · React · TypeScript",
    "Tailwind · MCP SDK",
    "macOS · Windows · Linux",
  ],
  lede: (
    <>
      MCP Lab is a desktop app for registering Model Context Protocol (MCP) servers, signing in to them, and listing the
      tools each one exposes. I built it to inspect servers before using them with an AI client.
    </>
  ),
  media: (
    <DemoVideo
      src={demoVideo}
      poster={demoPoster}
      aspectRatio="1280 / 714"
      label="Screen recording: the MCP Lab dashboard lists three registered servers; opening Notion shows its 64 tools, and selecting each tool shows its description and input schema"
      caption="# 12s demo · open a server, browse its 64 tools and their input schemas"
    />
  ),
  sections: [
    {
      id: "problem",
      content: (
        <Split>
          <div>
            <h2 className="cs-h2">Background</h2>
            <Paragraph>An MCP client connects to a server by URL and can call any tool the server exposes.</Paragraph>
            <Paragraph strong>
              Most remote servers require OAuth, so there was no simple way to list a server's tools without first
              adding it to an AI app. MCP Lab acts as the client: it signs in, connects, and shows each tool with its
              description and input schema.
            </Paragraph>
          </div>
          <Card title="goals">
            <BulletList
              items={[
                "Connect to remote servers, including ones that require OAuth sign-in.",
                "Keep tokens and client credentials encrypted at rest.",
                "Run as a desktop app with an installer for macOS, Windows and Linux.",
              ]}
            />
          </Card>
        </Split>
      ),
    },
    {
      id: "architecture",
      title: "Process layout",
      intro: (
        <>
          The app uses Electron's three processes. Network calls, OAuth and storage run in the main process; the React
          UI reaches them only through a typed preload API.
        </>
      ),
      content: (
        <Figure
          label="Renderer calls a typed preload API over IPC; only the main process talks to MCP servers, the authorization server, encrypted files and the OS key store"
          caption={
            <>
              The main process pushes <code>servers:updated</code> back to the UI when a sign-in finishes.
            </>
          }
        >
          <ProcessDiagram />
        </Figure>
      ),
    },
    {
      id: "oauth",
      title: "OAuth in a desktop app",
      intro: (
        <>
          The MCP SDK implements the protocol. The app provides the sign-in window, handles the callback, and stores the
          credentials.
        </>
      ),
      content: (
        <>
          <Steps
            steps={[
              { title: "401", body: "The server responds with 401 when the app first connects." },
              {
                title: "Register",
                body: "The app registers itself as an OAuth client (dynamic client registration).",
              },
              {
                title: "PKCE + state",
                body: "Each attempt gets a new code verifier and a single-use state value.",
              },
              {
                title: "Sign-in window",
                body: "Opens sandboxed, in a separate session, so its cookies are kept apart from the app.",
              },
              {
                title: "Callback",
                body: (
                  <>
                    The redirect to <code>mcp-lab://auth</code> is handled only inside that session.
                  </>
                ),
              },
              {
                title: "Tokens",
                body: "The code is exchanged for tokens, which are encrypted and saved; the tool list then loads.",
              },
            ]}
          />
          <Callouts
            items={[
              {
                question: "why a scoped callback?",
                answer: "The app doesn't register a system-wide URL handler, which another app could also claim.",
              },
              {
                question: "why single-use state?",
                answer: "A callback with an unknown or already-used state value is rejected.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "storage",
      title: "Credential storage",
      intro: (
        <>
          Credentials are encrypted with Electron's <code>safeStorage</code>. Only the encryption key is kept in the
          operating system's key store.
        </>
      ),
      content: (
        <DataTable
          columns={["data", "where", "protection"]}
          rows={[
            ["Registered servers", "server-store.json", { text: "plain JSON", tone: "warn" }],
            ["OAuth client registration", "client-store.json", { text: "encrypted", tone: "good" }],
            ["Access & refresh tokens", "token-store.json", { text: "encrypted", tone: "good" }],
            ["Encryption key", "Keychain · DPAPI · libsecret", { text: "OS-protected", tone: "good" }],
            ["PKCE verifier, live connections", "memory", "gone on quit"],
          ]}
        />
      ),
    },
    {
      id: "debugging",
      title: "Handling expired client registrations",
      intro: (
        <>
          Cloudflare expires dynamically registered clients after 90 days by default. After that, signing in failed with
          “Invalid client_id”.
        </>
      ),
      content: (
        <>
          <FlowPanels
            panels={[
              {
                title: "before",
                tone: "bad",
                flow: ["stored client_id", "sign-in page", "error page, no redirect"],
                body: "The OAuth spec doesn't allow redirecting back to an unknown client, so the error stayed on the server's page and the SDK's recovery logic never ran. The app couldn't sign in to that server again.",
              },
              {
                title: "after",
                tone: "good",
                flow: ["4xx on first load", "drop credentials", "re-register", "new sign-in"],
                body: "If the sign-in page returns a 4xx on first load, the app drops the stored client, registers again and restarts sign-in. It retries once per attempt; if that fails too, the window stays open with the server's error.",
              },
            ]}
          />
          <Note>
            Also handled: <code>invalid_grant</code> on refresh, error redirects, and code exchange against a dropped
            client.
          </Note>
        </>
      ),
    },
    {
      id: "next",
      label: "lessons && next",
      content: (
        <Split>
          <Labelled title="lessons">
            <BulletList
              items={[
                "Some failures happen where the SDK can't see them, such as in the sign-in window. Those cases need handling in the app itself.",
                "Keeping the UI behind a small typed IPC API made it easier to check which code could reach the network and credentials.",
                "Keeping only the encryption key in the OS key store means one key-store entry, however many servers and tokens are saved.",
              ]}
            />
          </Labelled>
          <Labelled title="roadmap">
            <Chips
              items={[
                "Tool playground",
                "STDIO servers in the UI",
                "Loopback redirect URI",
                "Client ID metadata documents",
              ]}
            />
          </Labelled>
        </Split>
      ),
    },
  ],
};

export default mcpLab;
