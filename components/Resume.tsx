import { Download, FileText } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export default function Resume() {
  return (
    <section className="section-wrap section-block" id="resume">
      <div className="resume-panel">
        <div className="resume-icon"><FileText size={27} /></div>
        <div className="resume-copy"><p className="eyebrow">RESUME</p><h2>Let’s make the next step count.</h2><p>Add your latest PDF resume to <code>public/resume.pdf</code>, then enable the download in <code>data/portfolio.ts</code>.</p></div>
        {portfolio.resume.available ? <a className="button button-primary" href={portfolio.resume.path} download><Download size={17} /> Download CV</a> : <span className="button button-disabled" aria-disabled="true">Resume PDF not added yet</span>}
      </div>
    </section>
  );
}
