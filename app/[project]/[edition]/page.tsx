import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { EditorialHeading } from "../../../components/editorial-heading";
import { Essay } from "../../../components/essay";
import { getEssay, readOptionalMarkdown } from "../../../lib/manuscript";
import { projects } from "../../../lib/site";

const stages = [
  { slug: "ideation", name: "Ideation & Discussions", prompt: "Add a class discussion note, an early question, or a notebook entry that helped narrow the topic." },
  { slug: "brainstorming", name: "Brainstorming & Mapping", prompt: "Add an idea map, a working outline, or a note showing how you grouped your evidence." },
  { slug: "rough-middle", name: "Rough Middle", prompt: "Add a passage or notebook entry showing an obstacle, a false start, or a new direction." },
  { slug: "drafts", name: "Drafts", prompt: "Add draft excerpts or a screenshot with a caption describing what this version was trying to do." },
  { slug: "revisions", name: "Revisions & Self-Assessment", prompt: "Add a before-and-after excerpt and a short note on what you changed and why." },
];

type Props = { params: Promise<{ project: string; edition: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...projects.map(({ slug }) => ({ project: slug, edition: "process" })),
    { project: "project-1", edition: "original" },
  ];
}

async function resolveEdition({ params }: Props) {
  const { project: slug, edition } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project || (edition !== "process" && !(edition === "original" && slug === "project-1"))) notFound();
  return { project, original: edition === "original" };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { project, original } = await resolveEdition(props);
  return {
    title: original ? `${getEssay(project, true).title} — Original Draft` : `Project ${project.numeral} — Process`,
    description: original ? project.description : `The writing process for Project ${project.numeral}, from initial ideas through revision.`,
    alternates: { canonical: `/${project.slug}/${original ? "original" : "process"}` },
  };
}

export default async function EditionPage(props: Props) {
  const { project, original } = await resolveEdition(props);
  if (original) return <Essay project={project} original />;

  return (
    <section className="paper">
      <EditorialHeading label={`Project ${project.numeral} / ${project.theme}`} title="Writing Process"
        intro="An archive of the thinking, drafting, and revision behind the essay." />
      <div className="reading-width">
        <div className="process-list">
          {stages.map((stage, index) => {
            const entry = readOptionalMarkdown(`process/${project.slug}/${stage.slug}`);
            return (
              <details key={stage.slug} open={index === 0}>
                <summary><span className="stage-number">0{index + 1}</span> {stage.name}</summary>
                <div className="stage-body">
                  {entry ? <div className="prose"><Markdown>{entry}</Markdown></div> : (
                    <>
                      <p>{stage.prompt}</p>
                      <div className="stage-slots"><span>Notebook entry slot</span><span>Screenshot & caption slot</span></div>
                    </>
                  )}
                </div>
              </details>
            );
          })}
        </div>
        <div className="end-links">
          <Link className="card-link" href={`/${project.slug}`}>Read the final essay</Link>
        </div>
      </div>
    </section>
  );
}
