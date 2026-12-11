"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { MouseEvent, ReactNode } from "react";

type Stage = { title: string; notebook: string; summary: string; excerpts: ReactNode };
const stepChange = "process-step-change";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(stepChange, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(stepChange, onChange);
  };
}

function readStep() {
  return new URLSearchParams(window.location.search).get("step") ?? "";
}

function serverStep() {
  return null;
}

export function ProcessTimeline({ essayHref, stages }: { essayHref: string; stages: Stage[] }) {
  const step = useSyncExternalStore(subscribe, readStep, serverStep);
  const current = stages.findIndex((_, index) => step === String(index + 1));
  const active = current === -1 ? 0 : current;
  const [visited, setVisited] = useState<Set<number>>(() => new Set());
  const stageHeadings = useRef<Array<HTMLHeadingElement | null>>([]);
  const focusTarget = useRef<number | null>(null);

  useEffect(() => {
    if (focusTarget.current !== active) return;
    focusTarget.current = null;
    stageHeadings.current[active]?.focus();
  }, [active]);

  function select(index: number) {
    if (index < 0 || index >= stages.length) return;
    if (index === active) {
      stageHeadings.current[index]?.focus();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.set("step", String(index + 1));
    url.hash = "";
    focusTarget.current = index;
    setVisited((previous) => new Set([...previous, active, index]));
    window.history.pushState(null, "", url);
    window.dispatchEvent(new Event(stepChange));
  }

  function follow(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    select(index);
  }

  function stepHref(index: number) {
    return `?step=${index + 1}#step-${index + 1}`;
  }

  return (
    <>
      <nav aria-label="Process timeline" className="process-rail">
        <ol role="list">
          {stages.map(({ title }, index) => (
            <li key={index}>
              <a href={stepHref(index)} onClick={(event) => follow(event, index)}
                aria-current={step !== null && index === active ? "step" : undefined}>
                <span className="stage-number">{index + 1}
                  {visited.has(index) && index !== active && <span role="img" aria-label="Visited"> ✓</span>}
                </span>{" "}
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {stages.map(({ title, notebook, summary, excerpts }, index) => (
        <section className="process-stage" key={index} id={`step-${index + 1}`} aria-labelledby={`step-title-${index + 1}`}
          hidden={step !== null && index !== active}>
          <p className="eyebrow">Step {index + 1} of {stages.length} · {notebook}</p>
          <h2 id={`step-title-${index + 1}`} tabIndex={step === null ? undefined : 0}
            ref={(heading) => { stageHeadings.current[index] = heading; }}
            onKeyDown={(event) => {
              if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
              const offset = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
              if (!offset || index + offset < 0 || index + offset >= stages.length) return;
              event.preventDefault();
              select(index + offset);
            }}>{title}</h2>
          {step !== null && <p className="process-keys">Use ← / → when the step heading is focused.</p>}
          <h3>What changed</h3>
          <p className="prose">{summary}</p>
          <h3>From my notebook</h3>
          <div className="prose notebook-excerpts">{excerpts}</div>
          <nav className="end-links process-pagination" aria-label="Process pagination">
            {index === 0
              ? <button className="back-link" type="button" disabled>← Previous Step</button>
              : <a className="back-link" href={stepHref(index - 1)} onClick={(event) => follow(event, index - 1)}>← Previous Step</a>}
            {index === stages.length - 1
              ? <Link className="card-link" href={essayHref}>Read the final essay →</Link>
              : <a className="card-link" href={stepHref(index + 1)} onClick={(event) => follow(event, index + 1)}>Next Step →</a>}
          </nav>
        </section>
      ))}
    </>
  );
}
