"use client";
import { useState } from "react";
import type { Block } from "@/lib/freebies/types";

function Copy({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="fz-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {}
      }}
    >
      {done ? "Copied" : label}
    </button>
  );
}

function Prompt({ label, text }: { label: string; text: string }) {
  return (
    <div className="fz-prompt">
      <div className="fz-prompt-top">
        <span>{label}</span>
        <Copy text={text} />
      </div>
      <p>{text}</p>
    </div>
  );
}

export function allText(blocks: Block[]): string {
  const out: string[] = [];
  for (const b of blocks) {
    if (b.type === "prompt") out.push(`${b.label}\n${b.text}`);
    if (b.type === "steps") b.steps.forEach((s) => s.prompt && out.push(`${s.prompt.label}\n${s.prompt.text}`));
  }
  return out.join("\n\n");
}

export default function BlockView({ blocks, slug }: { blocks: Block[]; slug: string }) {
  const [doneSteps, setDoneSteps] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem(`bwo:steps:${slug}`) || "{}");
    } catch {
      return {};
    }
  });
  const toggle = (k: string) =>
    setDoneSteps((p) => {
      const n = { ...p, [k]: !p[k] };
      try {
        localStorage.setItem(`bwo:steps:${slug}`, JSON.stringify(n));
      } catch {}
      return n;
    });

  const copyAll = allText(blocks);

  return (
    <div className="fz-blocks">
      {copyAll && (
        <div className="fz-copyall">
          <div>
            <strong>Copy every prompt</strong>
            <span>All prompts below as one text block.</span>
          </div>
          <Copy text={copyAll} label="Copy all" />
        </div>
      )}
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading":
            return <h2 key={i}>{b.text}</h2>;
          case "text":
            return <p key={i} className="fz-p">{b.text}</p>;
          case "list":
            return (
              <ul key={i} className="fz-list">
                {b.items.map((it, j) => <li key={j}>{it}</li>)}
              </ul>
            );
          case "callout":
            return (
              <div key={i} className="fz-callout">
                {b.title && <strong>{b.title}</strong>}
                <p>{b.text}</p>
              </div>
            );
          case "prompt":
            return <Prompt key={i} label={b.label} text={b.text} />;
          case "download":
            return <a key={i} className="fz-btn" href={b.href} download>{b.label}</a>;
          case "steps": {
            const total = b.steps.length;
            const n = b.steps.filter((_, j) => doneSteps[`${i}-${j}`]).length;
            return (
              <section key={i}>
                {b.title && <h2>{b.title}</h2>}
                <p className="fz-progress">{n} of {total} steps done</p>
                {b.steps.map((s, j) => {
                  const k = `${i}-${j}`;
                  return (
                    <div key={k} className={`fz-step ${doneSteps[k] ? "done" : ""}`}>
                      <button type="button" className="fz-check" onClick={() => toggle(k)} aria-pressed={!!doneSteps[k]} aria-label={`Mark step ${j + 1} done`}>
                        {doneSteps[k] ? "✓" : j + 1}
                      </button>
                      <div>
                        <h3>{s.title}</h3>
                        <p className="fz-p">{s.text}</p>
                        {s.prompt && <Prompt label={s.prompt.label} text={s.prompt.text} />}
                      </div>
                    </div>
                  );
                })}
              </section>
            );
          }
          case "groups":
            return (
              <section key={i}>
                {b.title && <h2>{b.title}</h2>}
                {b.intro && <p className="fz-p">{b.intro}</p>}
                {b.groups.map((g, j) => (
                  <div key={j} className="fz-group">
                    <h3>{g.name}</h3>
                    {g.items.map((it, k) => (
                      <div key={k} className="fz-chip">
                        <span>{it}</span>
                        <Copy text={it} />
                      </div>
                    ))}
                  </div>
                ))}
              </section>
            );
        }
      })}
    </div>
  );
}
