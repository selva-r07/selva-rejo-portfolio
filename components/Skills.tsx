import SectionHeading from "./SectionHeading";
import { portfolio } from "@/data/portfolio";

export default function Skills() {
  return (
    <section className="section-wrap section-block" id="skills">
      <SectionHeading eyebrow="TECHNICAL TOOLKIT" title="Skills I’m developing and applying." description="A practical toolkit across programming, data analysis, databases, and application development." />
      <div className="skills-grid">
        {portfolio.skills.map((group, index) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-card-top"><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3></div>
            <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </article>
        ))}
      </div>
      <p className="skills-footnote">Skills are presented as a learning and working toolkit, not as proficiency ratings.</p>
    </section>
  );
}
