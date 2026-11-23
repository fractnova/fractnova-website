import SectionHeading from "./SectionHeading.jsx";
import { steps } from "../data.js";

export default function Approach() {
  return (
    <section className="section section-dark" id="approach">
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="container">
        <SectionHeading
          light
          eyebrow="How we work"
          title={<>A practical, collaborative<br /><em>offshore model.</em></>}
          intro="Our India-based engineers work with client teams around the world through an agreed delivery process, communication cadence, and quality expectations."
        />
        <ol className="timeline">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li className="timeline-step" key={title} data-reveal style={{ "--delay": `${i * 100}ms` }}>
              <div className="timeline-head"><span className="timeline-num">0{i + 1}</span><span className="timeline-line" aria-hidden="true"></span></div>
              <span className="icon-box icon-box-dark"><Icon size={22} strokeWidth={1.7} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <div className="approach-banner" data-reveal>
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80" alt="A project team planning and discussing delivery" loading="lazy" />
          <div className="approach-banner-copy"><span>Our delivery model</span><strong>Connected teams. Clear priorities.</strong></div>
        </div>
      </div>
    </section>
  );
}
