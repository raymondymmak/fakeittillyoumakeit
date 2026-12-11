import Markdown from "react-markdown";
import { readMarkdown } from "../lib/manuscript";
import type { Project } from "../lib/site";

export function ProjectSources({ project }: { project: Project }) {
  return (
    <>
      {project.number === "02" && <p className="draft-note">Source list in progress. Full MLA entries will accompany the revised essay.</p>}
      <div className="prose bibliography"><Markdown>{readMarkdown(`${project.slug}-sources`)}</Markdown></div>
    </>
  );
}
