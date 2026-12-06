import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section className="section-wrap section-block" id="contact">
      <SectionHeading eyebrow="GET IN TOUCH" title="Have an opportunity or an idea?" description="I’m open to conversations about paid internships, entry-level opportunities, and collaborative technical projects." />
      <div className="contact-panel">
        <div className="contact-main">
          <p className="contact-lead">I’d be glad to connect, learn more about the opportunity, and share how my current skills and projects may be relevant.</p>
          <div className="contact-detail"><MapPin size={17} /><span>{portfolio.location}</span></div>
          <div className="contact-detail"><span className="status-dot" /><span>{portfolio.availability}</span></div>
          {portfolio.contactEmail ? <a className="contact-detail contact-anchor" href={`mailto:${portfolio.contactEmail}`}><Mail size={17} /><span>{portfolio.contactEmail}</span><ArrowUpRight size={15} /></a> : <p className="email-note">Email contact: add your email in <code>data/portfolio.ts</code> to display it here.</p>}
        </div>
        <div className="contact-links">
          <a href={portfolio.social.linkedin} target="_blank" rel="noreferrer"><span><Linkedin /></span><div><b>LinkedIn</b><small>Connect professionally</small></div><ArrowUpRight /></a>
          <a href={portfolio.social.github} target="_blank" rel="noreferrer"><span><Github /></span><div><b>GitHub</b><small>Explore my code</small></div><ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
