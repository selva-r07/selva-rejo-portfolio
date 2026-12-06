import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { portfolio } from "@/data/portfolio";

export default function Experience() {
  return (
    <section className="section-wrap section-block" id="experience">
      <SectionHeading eyebrow="MY JOURNEY" title="Experience & education." description="The academic and early-career experiences shaping my technical direction." />
      <div className="journey-grid">
        <div>
          <h3 className="journey-heading"><BriefcaseBusiness size={18} /> EXPERIENCE</h3>
          <div className="timeline">
            {portfolio.experience.map(item => <article className="timeline-item" key={item.company}>
              <span className="timeline-point" />
              <p className="timeline-period">{item.period} · {item.location}</p>
              <h4>{item.role}</h4><p className="timeline-place">{item.company}</p><p className="timeline-note">{item.note}</p>
            </article>)}
          </div>
        </div>
        <div>
          <h3 className="journey-heading"><GraduationCap size={19} /> EDUCATION</h3>
          <div className="timeline">
            {portfolio.education.map(item => <article className="timeline-item" key={item.degree}>
              <span className="timeline-point" />
              <p className="timeline-period">{item.period}</p>
              <h4>{item.degree}</h4><p className="timeline-place">{item.institution}</p><p className="timeline-note">{item.status}</p>
            </article>)}
          </div>
        </div>
      </div>
    </section>
  );
}
