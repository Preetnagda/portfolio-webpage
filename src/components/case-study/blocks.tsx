// Building blocks for case study pages (src/case-studies/*.tsx).
import { useEffect, useRef, type ReactNode } from "react";

/** Silent looping screen recording; stays paused on its poster under Reduce Motion. */
export function DemoVideo({
  src,
  poster,
  label,
  caption,
  aspectRatio,
}: {
  src: string;
  poster: string;
  /** Text alternative describing what the recording shows. */
  label: string;
  caption?: string;
  /** e.g. "1280 / 714", so the page doesn't jump while the video loads. */
  aspectRatio: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (mq.matches) video.pause();
      else video.play().catch(() => {});
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <figure className="cs-demo">
      <div className="cs-demo-frame">
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label={label}
          style={{ aspectRatio }}
        />
      </div>
      {caption && <figcaption className="cs-caption-mono">{caption}</figcaption>}
    </figure>
  );
}

/** Two (or more) columns that stack on narrow screens. */
export function Split({ children }: { children: ReactNode }) {
  return <div className="cs-split">{children}</div>;
}

/** Bordered card with a "# title" comment line. */
export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="facts-card">
      <div className="facts-title"># {title}</div>
      {children}
    </div>
  );
}

/** "# title" comment line followed by content, without a card. */
export function Labelled({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <div className="facts-title"># {title}</div>
      {children}
    </div>
  );
}

export function Paragraph({ children, strong }: { children: ReactNode; strong?: boolean }) {
  return <p className={strong ? "cs-p cs-p-strong" : "cs-p"}>{children}</p>;
}

export function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="cs-list">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <div className="skill-tags">
      {items.map((item) => (
        <span key={item} className="skill-tag">
          {item}
        </span>
      ))}
    </div>
  );
}

/** Numbered cards (01, 02, …) for a sequence such as a protocol flow. */
export function Steps({ steps }: { steps: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="cs-steps">
      {steps.map((step, i) => (
        <li key={step.title} className="cs-step">
          <div className="cs-step-num">{String(i + 1).padStart(2, "0")}</div>
          <div className="cs-step-title">{step.title}</div>
          <div className="cs-step-body">{step.body}</div>
        </li>
      ))}
    </ol>
  );
}

/** Short Q&A notes with an accent rule, e.g. "why X?". */
export function Callouts({ items }: { items: { question: string; answer: ReactNode }[] }) {
  return (
    <div className="cs-notes">
      {items.map((item) => (
        <div key={item.question} className="cs-note">
          <span className="cs-note-q">{item.question}</span>
          <br />
          {item.answer}
        </div>
      ))}
    </div>
  );
}

export type Tone = "default" | "muted" | "good" | "warn" | "bad";

export interface TableCell {
  text: string;
  tone?: Tone;
}

/** Scrollable data table; the first column is emphasised. */
export function DataTable({ columns, rows }: { columns: string[]; rows: (string | TableCell)[][] }) {
  return (
    <div className="cs-table-wrap">
      <table className="cs-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} scope="col">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => {
                const { text, tone } = typeof cell === "string" ? { text: cell, tone: undefined } : cell;
                const resolved = tone ?? (c === 0 ? "default" : "muted");
                return (
                  <td key={c} className={`cs-tone-${resolved}`}>
                    {text}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface FlowPanel {
  title: string;
  tone: "good" | "bad";
  /** Chain of steps drawn with arrows. */
  flow: string[];
  /** Index of the step drawn in the panel's tone; defaults to the last. */
  highlight?: number;
  body: ReactNode;
}

/** Side-by-side panels, e.g. "# before" / "# after" of a fix. */
export function FlowPanels({ panels }: { panels: FlowPanel[] }) {
  return (
    <div className="cs-compare">
      {panels.map((panel) => (
        <div key={panel.title} className="cs-panel">
          <div className={`cs-panel-title cs-tone-${panel.tone}`}># {panel.title}</div>
          <div className="cs-flow">
            {panel.flow.map((step, i) => {
              const marked = i === (panel.highlight ?? panel.flow.length - 1);
              return (
                <span key={step} className="cs-flow-item">
                  {i > 0 && <span className="cs-flow-arrow">→</span>}
                  <span className={marked ? `cs-flow-step cs-flow-${panel.tone}` : "cs-flow-step"}>{step}</span>
                </span>
              );
            })}
          </div>
          <p className="cs-panel-body">{panel.body}</p>
        </div>
      ))}
    </div>
  );
}

/** Small footnote paragraph under a block. */
export function Note({ children }: { children: ReactNode }) {
  return <p className="cs-panel-body cs-also">{children}</p>;
}

/** Wide figure (e.g. a diagram) with a caption; scrolls sideways on small screens. */
export function Figure({ label, caption, children }: { label: string; caption?: ReactNode; children: ReactNode }) {
  return (
    <figure className="cs-figure">
      <div className="cs-arch" role="img" aria-label={label}>
        {children}
      </div>
      {caption && <figcaption className="cs-caption">{caption}</figcaption>}
    </figure>
  );
}
