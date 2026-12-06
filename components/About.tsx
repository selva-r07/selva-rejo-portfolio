import { BookOpen, BrainCircuit, Code2 } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section-wrap section-block" id="about">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curiosity turns into capability." description="A computer science foundation, a growing data science skill set, and a practical approach to building." />
      <div className="about-grid">
        <div className="about-copy">
          <p>{portfolio.about}</p>
          <p className="availability-copy">{portfolio.availability}</p>
        </div>
        <div className="about-values">
          <article className="value-card"><span className="value-icon"><BrainCircuit /></span><h3>Data-minded</h3><p>Exploring patterns, asking questions, and learning to turn structured data into useful insight.</p></article>
          <article className="value-card"><span className="value-icon"><Code2 /></span><h3>Builder mindset</h3><p>Applying programming and software development to create practical, working solutions.</p></article>
          <article className="value-card"><span className="value-icon"><BookOpen /></span><h3>Always learning</h3><p>Strengthening core concepts through coursework, hands-on practice, and personal projects.</p></article>
        </div>
      </div>
    </section>
  );
}
