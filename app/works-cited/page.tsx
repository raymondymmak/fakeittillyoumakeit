import type { Metadata } from "next";
import { EditorialHeading } from "../../components/editorial-heading";
import { ProjectSources } from "../../components/project-sources";
import { projects } from "../../lib/site";

export const metadata: Metadata = {
  title: "Works Cited",
  description: "The combined bibliography for Projects I, II, and III of Raymond Mak’s writing portfolio.",
  alternates: { canonical: "/works-cited" },
};

export default function WorksCitedPage() {
  return (
    <article className="paper">
      <EditorialHeading label="Bibliography" title="Works Cited" intro="Sources organized by project." />
      <div className="reading-width">
        <nav className="reading-links citation-nav" aria-label="Bibliography sections">
          {projects.map((project) => <a key={project.slug} href={`#${project.slug}`}>Project {project.numeral}</a>)}
        </nav>
        {projects.map((project) => (
          <section className="citation-section" key={project.slug} id={project.slug}>
            <p className="eyebrow">{project.theme}</p>
            <h2>Project {project.numeral}</h2>
            <ProjectSources project={project} />
          </section>
        ))}
      </div>
    </article>
  );
}
