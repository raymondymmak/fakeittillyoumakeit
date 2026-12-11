import Link from "next/link";
import Markdown from "react-markdown";
import { formatWords, getEssay, publicFigure, readMarkdown } from "../lib/manuscript";
import { site, type Project } from "../lib/site";
import { ReadingProgress } from "./reading-progress";

export function Essay({ project, original = false }: { project: Project; original?: boolean }) {
  const { title, wordCount, blocks } = getEssay(project, original);
  const base = `/${project.slug}`;

  return (
    <article className="paper">
      <ReadingProgress />
      <header className="reading-header reading-width">
        <Link className="back-link" href="/">← Table of Contents</Link>
        <p className="eyebrow">Project {project.numeral} / {original ? "Original draft" : project.form}</p>
        <h1>{title}</h1>
        <p className="byline">{site.author} <span>·</span> {formatWords(wordCount)} <span>·</span> {site.term}</p>
        <nav className="reading-links" aria-label="Project editions">
          <Link href={`${base}/process`}>Process</Link>
          {project.number === "01" && <Link href={original ? base : `${base}/original`}>{original ? "Revised final" : "Original draft"}</Link>}
          <Link href={`/works-cited#${project.slug}`}>Works Cited</Link>
        </nav>
      </header>
      <div className="reading-width">
        {!original && project.number === "01" && (
          <aside className="editorial-note" aria-labelledby="changes-heading">
            <p className="eyebrow">Revision notes</p>
            <h2 id="changes-heading">What Changed</h2>
            <Markdown>{readMarkdown("project-1-revisions")}</Markdown>
            <div className="comparison-slot" aria-label="Before and after screenshot slots">
              {["Before", "After"].map((label) => {
                const image = publicFigure(`project-1-${label.toLowerCase()}.jpg`);
                return image ? (
                  <figure key={label}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image} alt={`${label} revision screenshot`} loading="lazy" />
                    <figcaption>{label}</figcaption>
                  </figure>
                ) : <span key={label}>{label} · screenshot slot</span>;
              })}
            </div>
          </aside>
        )}
        {project.number === "02" && (
          <aside className="draft-note"><strong>Revision in progress.</strong> This is the current Essay II draft; final portfolio revisions are underway.</aside>
        )}
        <div className="essay-prose prose" id="essay-body">
          {blocks.map((block, index) => {
            if (block.type === "prose") return <Markdown key={index}>{block.text}</Markdown>;
            if (block.type === "break") return <div key={index} className="essay-break" role="separator"><span aria-hidden="true">———</span></div>;
            if (block.type === "video") return (
              <figure className="essay-figure" key={index}>
                <iframe src={block.url} title={block.caption} loading="lazy" allowFullScreen
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" />
                <figcaption>{block.caption} <a href={block.watch}>Watch on YouTube</a></figcaption>
              </figure>
            );
            return (
              <figure className="essay-figure" key={index}>
                {block.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={block.image} alt={block.caption} loading="lazy" />
                ) : (
                  <div className="figure-slot" aria-hidden="true"><span>Image slot</span></div>
                )}
                <figcaption>{block.caption}</figcaption>
              </figure>
            );
          })}
        </div>
        <div className="end-links">
          <Link className="back-link" href="/">← Table of Contents</Link>
          <Link className="card-link" href={`/works-cited#${project.slug}`}>Works Cited</Link>
        </div>
      </div>
    </article>
  );
}
