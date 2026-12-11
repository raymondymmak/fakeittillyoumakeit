import Link from "next/link";
import type { Metadata } from "next";
import { formatWords, getEssay } from "../lib/manuscript";
import { projects, site } from "../lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const essays = projects.map((project) => ({ project, ...getEssay(project) }));
  const total = essays.reduce((sum, essay) => sum + essay.wordCount, 0);

  return (
    <>
      <section className="site-width hero" aria-labelledby="site-title">
        <p className="eyebrow hero-kicker">Writing Portfolio · {site.term}</p>
        <h1 id="site-title">{site.title}</h1>
        <p className="hero-subtitle">{site.subtitle}</p>
        <div className="hero-credit">
          <div>
            <p><strong>{site.author}</strong> <span>· {site.affiliation}</span></p>
            <p>{site.course} — “{site.seminar}” <span>· Instructor: {site.instructor}</span></p>
          </div>
          <dl className="hero-count">
            <dt>Total Word Count</dt>
            <dd>{total.toLocaleString("en-US")}</dd>
          </dl>
        </div>
      </section>

      <section className="contents-section" id="contents" aria-labelledby="contents-title">
        <div className="site-width">
          <h2 id="contents-title" className="contents-title">Table of Contents</h2>
          <div className="project-grid grid gap-x-8 md:grid-cols-3">
            {essays.map(({ project, title, wordCount }) => (
              <article key={project.slug} className={`project-card project-${project.number}`}>
                <p className="card-kicker">Project {project.numeral} <span>·</span> {project.form}</p>
                <h3>{title}</h3>
                <p className="card-description">{project.description}</p>
                <div className="card-footer">
                  <Link href={`/${project.slug}`} className="card-link" aria-label={`Read Project ${project.numeral} final essay`}>Read essay</Link>
                  <span>{formatWords(wordCount)}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="companion-grid grid gap-8 md:grid-cols-2">
            <section className="companion">
              <h3><Link href="/reflection">Reflection: Letter to Sloan</Link></h3>
              <p>Notes on what changed in my writing, what stayed with me, and what I’d pass on to next semester’s class.</p>
            </section>
            <section className="companion">
              <h3><Link href="/about">About {site.author}</Link></h3>
              <p>{site.about}</p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
