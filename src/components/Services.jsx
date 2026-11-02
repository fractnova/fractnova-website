import { Check } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { services } from "../data.js";

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="What we do"
          title={<>Engineering support that<br />fits your <em>roadmap.</em></>}
          intro="From a focused backend task to ongoing development support, we align our work with your team, systems, and delivery priorities."
        />
        <div className="service-grid">
          {services.map(({ icon: Icon, title, text, points }, i) => (
            <article className="card service-card" key={title} data-reveal style={{ "--delay": `${i * 80}ms` }}>
              <div className="service-top">
                <span className="icon-box"><Icon size={24} strokeWidth={1.7} /></span>
                <span className="index">0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul className="check-list">{points.map(p => <li key={p}><Check size={16} />{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
