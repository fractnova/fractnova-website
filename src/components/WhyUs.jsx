import { Target, Eye, ShieldCheck, MessageSquareText, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { reasons } from "../data.js";

export default function WhyUs() {
  return (
    <section className="section" id="why-us">
      <div className="container">
        <SectionHeading
          eyebrow="Why choose us"
          title={<>Engineering talent in India.<br />Working for <em>global clients.</em></>}
          intro="Our professionals have hands-on experience across multiple platforms and support live projects for clients around the world, as an extension of their in-house teams."
        />
        <div className="why-grid">
          {reasons.map(({ title, text }, i) => (
            <div className="why-item" key={title} data-reveal style={{ "--delay": `${(i % 3) * 80}ms` }}>
              <CheckCircle2 size={22} />
              <div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>

        <div className="about-block" id="about">
          <div className="about-copy" data-reveal>
            <div className="eyebrow">About Fractnova</div>
            <h2>A dependable technology partner, <em>from India to your team.</em></h2>
            <p>Fractnova Technologies is an emerging, India-based IT consulting and software services company supporting projects for clients across the globe. We provide software engineering expertise across platforms and remote development support that integrates with client-side architects, project managers, and engineering teams.</p>
            <p>We focus on understanding requirements, maintaining code quality, meeting deadlines, and building long-term relationships. Fractnova operates from India only and has no branches in other countries.</p>
            <div className="values">
              <div><ShieldCheck size={22} /><span><strong>Quality minded</strong><small>Maintainable, dependable engineering</small></span></div>
              <div><MessageSquareText size={22} /><span><strong>Collaborative</strong><small>Open communication and alignment</small></span></div>
            </div>
          </div>
          <div className="mv-stack">
            <article className="mv-card" data-reveal><Target size={24} /><h3>Our Mission</h3><p>To empower businesses worldwide with reliable, high-quality, and cost-effective software engineering services through skilled offshore development teams.</p></article>
            <article className="mv-card" data-reveal style={{ "--delay": "100ms" }}><Eye size={24} /><h3>Our Vision</h3><p>To become a trusted global IT consulting partner, connecting businesses with exceptional engineering talent and delivering technology solutions that create lasting value.</p></article>
          </div>
        </div>
      </div>
    </section>
  );
}
