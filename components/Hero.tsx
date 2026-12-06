import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="availability"><span className="status-dot" /> OPEN TO PAID INTERNSHIP OPPORTUNITIES</div>
        <p className="hero-kicker">HELLO, I&apos;M</p>
        <h1>Selva <span>Rejo.</span></h1>
        <h2>{portfolio.role}<br /><span>{portfolio.headline}</span></h2>
        <p className="hero-intro">{portfolio.introduction}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <a className="button button-secondary" href="#contact">Let&apos;s connect</a>
        </div>
        <div className="hero-socials">
          <a href={portfolio.social.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          <a href={portfolio.social.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          <span><span className="location-dot" /> {portfolio.location}</span>
        </div>
      </div>
      <div className="hero-art" aria-label="Abstract data science visual">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />
        <div className="hero-core">
          <span className="core-label">DATA / CODE / INSIGHT</span>
          <strong>SR</strong>
          <span className="core-line" />
          <span className="core-caption">LEARNING · BUILDING · ANALYSING</span>
        </div>
        <div className="float-chip chip-python"><span className="chip-dot" /> PYTHON</div>
        <div className="float-chip chip-data"><Sparkles size={14} /> DATA SCIENCE</div>
        <div className="float-chip chip-sql">SQL <span>↗</span></div>
        <div className="art-grid" />
      </div>
      <a href="#about" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
    </section>
  );
}
