import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github, Layers3 } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolio.projects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolio.projects.find(item => item.slug === slug);
  return { title: project ? `${project.name} | Selva Rejo` : "Project | Selva Rejo" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = portfolio.projects.find(item => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="project-detail section-wrap">
        <Link href="/#projects" className="back-link"><ArrowLeft size={16} /> Back to projects</Link>
        <p className="eyebrow">PROJECT CASE STUDY</p>
        <h1>{project.name}</h1>
        <p className="project-detail-lead">{project.overview}</p>
        <div className="detail-tags">{project.technologies.map(item => <span key={item}>{item}</span>)}</div>
        <div className="detail-grid">
          <section className="detail-card"><h2>Problem context</h2><p>{project.problem}</p></section>
          <section className="detail-card"><h2>Project direction</h2><p>{project.description}</p></section>
        </div>
        <section className="detail-card feature-card">
          <h2><Layers3 size={19} /> Confirmed technology and project context</h2>
          <ul>{project.verifiedFeatures.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <p className="project-caveat">{project.note}</p>
        </section>
        <div className="detail-actions">
          <a className="button button-primary" href={project.repository} target="_blank" rel="noreferrer"><Github size={17} /> View GitHub repository <ArrowUpRight size={16} /></a>
          <Link className="button button-secondary" href="/#contact">Discuss this project</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
