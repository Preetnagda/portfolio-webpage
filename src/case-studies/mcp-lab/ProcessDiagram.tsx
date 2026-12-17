// Electron process diagram; layout styles live in case-study.css (.cs-arch-*).
export default function ProcessDiagram() {
  const targets = [
    ["HTTP", "MCP server"],
    ["OAuth", "Auth server"],
    ["tokens", "Encrypted JSON"],
    ["key", "OS key store"],
  ];
  return (
    <div className="cs-arch-row">
      <div className="cs-node cs-node-renderer">
        <div className="cs-node-title">Renderer</div>
        <div className="cs-node-body">
          React UI
          <br />
          no Node, no SDK
        </div>
      </div>
      <div className="cs-edge">
        invoke<div className="cs-edge-arrow">→</div>
      </div>
      <div className="cs-node cs-node-preload">
        <div className="cs-node-title">Preload</div>
        <div className="cs-node-body">
          typed window.api
          <br />
          only bridge
        </div>
      </div>
      <div className="cs-edge">
        IPC<div className="cs-edge-arrow">→</div>
      </div>
      <div className="cs-node cs-node-main">
        <div className="cs-node-title">Main process</div>
        <div className="cs-node-body">
          API layer
          <br />
          MCP client
          <br />
          OAuth provider
          <br />
          Auth window + callback
          <br />
          Storage
        </div>
      </div>
      <div className="cs-edge cs-edge-short">
        <div className="cs-edge-arrow">→</div>
      </div>
      <div className="cs-targets">
        {targets.map(([label, target]) => (
          <div key={target} className="cs-target">
            <span className="cs-target-label">{label}</span>
            <span className="cs-target-box">{target}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
