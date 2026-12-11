import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Essay } from "../../components/essay";
import { getEssay } from "../../lib/manuscript";
import { projects } from "../../lib/site";

type Props = { params: Promise<{ project: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ project: slug }));
}

async function resolveProject({ params }: Props) {
  const { project: slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const project = await resolveProject(props);
  return { title: getEssay(project).title, description: project.description, alternates: { canonical: `/${project.slug}` } };
}

export default async function FinalPage(props: Props) {
  return <Essay project={await resolveProject(props)} />;
}
