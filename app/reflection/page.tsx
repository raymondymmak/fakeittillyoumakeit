import type { Metadata } from "next";
import Markdown from "react-markdown";
import { EditorialHeading } from "../../components/editorial-heading";
import { readMarkdown } from "../../lib/manuscript";

export const metadata: Metadata = {
  title: "Reflection",
  description: "Raymond Mak’s Letter to Sloan: reflections on writing, reading, and critical thinking in COLWRIT R4A.",
  alternates: { canonical: "/reflection" },
};

export default function ReflectionPage() {
  return (
    <article className="paper">
      <EditorialHeading label="Reflective Essay" title="Letter to Sloan"
        intro="On writing, reading, and critical thinking in COLWRIT R4A." />
      <div className="reading-width">
        <p className="draft-note"><strong>Working outline.</strong> These notes are organized around the three reflection prompts.</p>
        <div className="prose reflection-prose"><Markdown>{readMarkdown("reflection")}</Markdown></div>
      </div>
    </article>
  );
}
