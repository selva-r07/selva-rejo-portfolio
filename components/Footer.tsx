import { Github, Linkedin, ArrowUp } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-wrap footer-inner">
        <a className="brand" href="#home"><span className="brand-mark">SR</span><span>SELVA REJO<span className="brand-dot">.</span></span></a>
        <p>Building skills. Exploring data. Creating with purpose.</p>
        <div className="footer-right">
          <a href={portfolio.social.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href={portfolio.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="#home" aria-label="Back to top"><ArrowUp size={17} /></a>
        </div>
        <small>© {new Date().getFullYear()} {portfolio.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
