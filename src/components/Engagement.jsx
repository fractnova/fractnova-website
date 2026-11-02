import { ArrowUpRight, Check } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { engagementModels } from "../data.js";

export default function Engagement() {
  return (
    <section className="section section-tint" id="engagement">
      <div className="container">
        <SectionHeading
          center
          eyebrow="Engagement models"
          title={<>Work with us the way<br />that <em>suits you.</em></>}
          intro="Choose a model that matches your project stage, budget, and how closely you want to collaborate."
        />
        <div className="engagement-grid">
          {engagementModels.map(({ icon: Icon, name, tagline, text, fits, featured }, i) => (
            <article className={`card engagement-card${featured ? " is-featured" : ""}`} key={name} data-reveal style={{ "--delay": `${i * 90}ms` }}>
              {featured && <span className="badge">Most popular</span>}
              <span className="icon-box"><Icon size={24} strokeWidth={1.7} /></span>
              <small className="tagline">{tagline}</small>
              <h3>{name}</h3>
              <p>{text}</p>
              <div className="fits-label">Best for</div>
              <ul className="check-list">{fits.map(f => <li key={f}><Check size={16} />{f}</li>)}</ul>
              <a className={`button ${featured ? "button-accent" : "button-outline"}`} href="#contact">Enquire <ArrowUpRight size={16} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
