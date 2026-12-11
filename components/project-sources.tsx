import Markdown from "react-markdown";
import { readMarkdown } from "../lib/manuscript";
import type { Project } from "../lib/site";

export function ProjectSources({ project }: { project: Project }) {
  return (
    <div className="prose bibliography"><Markdown>{readMarkdown(`${project.slug}-sources`)}</Markdown></div>
  );
}
