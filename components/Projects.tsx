import Link from "next/link";
import { ArrowUpRight, Github, Database, ChartNoAxesCombined } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "@/data/portfolio";

export default function Projects() {
  return (
    <section className="section-wrap section-block" id="projects">
      <SectionHeading eyebrow="SELECTED WORK" title="Projects with a purpose." description="A closer look at how I apply programming and data tools to practical problems." />
      <div className="project-list">
        {portfolio.projects.filter(project => project.featured).map(project => (
          <article className="project-feature" key={project.slug}>
            <div className="project-visual">
              <div className="dashboard-window">
                <div className="window-bar"><i /><i /><i /><span>ACADEMIC ANALYTICS / OVERVIEW</span></div>
                <div className="dashboard-content">
                  <div className="dashboard-title">Student performance</div>
                  <div className="dashboard-subtitle">Illustrative project concept — not a product screenshot</div>
                  <div className="dashboard-panels">
                    <div className="mini-panel"><span>RECORDS</span><b>01</b><small>Academic data</small></div>
                    <div className="mini-panel"><span>ANALYSIS</span><b><ChartNoAxesCombined size={22} /></b><small>Performance trends</small></div>
                  </div>
                  <div className="chart-panel">
                    <div className="chart-label">DATA WORKFLOW</div>
                    <div className="workflow"><span>CSV / INPUT</span><b>→</b><span>PYTHON</span><b>→</b><span>INSIGHTS</span></div>
                    <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div>
                  </div>
                </div>
              </div>
              <div className="visual-caption"><Database size={14} /> PYTHON · DATA · ANALYTICS</div>
            </div>
            <div className="project-info">
              <div className="project-meta"><span>FEATURED PROJECT</span><span>{project.category}</span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tech">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
              <div className="project-actions">
                <Link href={`/projects/${project.slug}`} className="text-link">View case study <ArrowUpRight size={16} /></Link>
                <a href={project.repository} target="_blank" rel="noreferrer" className="text-link"><Github size={16} /> Source code</a>
              </div>
              <p className="project-caveat">The case study identifies confirmed stack details and flags implementation details that should be checked against the repository.</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
