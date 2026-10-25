import { siteConfig } from "./config.js";
import React from "react";
import {
  ArrowUpRight, Code2, Layers3, UsersRound, Wrench, Check,
  Menu, X, Globe2, ShieldCheck, MessageSquareText, MoveRight,
  Target, Eye, Mail, Phone, MapPin, Building2
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Java Backend Development",
    text: "Build and improve reliable backend systems, APIs, and services that support your business.",
    points: ["Core Java & Advanced Java", "Spring Boot & Spring Framework", "REST API development & integration", "Microservices architecture", "Enhancement & optimization"]
  },
  {
    icon: UsersRound,
    title: "Offshore Java Engineering Teams",
    text: "Extend your engineering capacity with skilled professionals based in India.",
    points: ["Dedicated Java developers in India", "Remote support for US projects", "Flexible team scaling", "Works with your architects & PMs"]
  },
  {
    icon: Layers3,
    title: "IT Consulting & Engineering",
    text: "Turn technical requirements into practical, maintainable software solutions.",
    points: ["Technical consulting & implementation", "Application development & enhancement", "Database integration & backend services", "Code reviews & performance"]
  },
  {
    icon: Wrench,
    title: "Application Support",
    text: "Keep existing applications dependable with ongoing maintenance and improvements.",
    points: ["Production issue analysis & resolution", "Bug fixing & troubleshooting", "Existing application maintenance", "Ongoing technical support"]
  }
];

const steps = [
  ["01", "Understand", "We align on your requirements, project goals, technology, and delivery expectations."],
  ["02", "Build the team", "We identify suitable India-based Java professionals for your project needs."],
  ["03", "Collaborate", "Our engineers work remotely with your team using agreed tools and workflows."],
  ["04", "Deliver & improve", "We focus on maintainable code, clear communication, and continuous improvement."]
];

const reasons = [
  "Skilled Java engineering talent in India",
  "Cost-effective offshore development support",
  "Flexible engagement models",
  "Strong focus on code quality and reliability",
  "Collaborative communication with US clients",
  "Commitment to confidentiality and client satisfaction"
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#home" aria-label="Fractnova Technologies home" onClick={closeMenu}>
          <span className="brand-mark">F<span>.</span></span>
          <span className="brand-name">FRACTNOVA<small>TECHNOLOGIES</small></span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#why-us" onClick={closeMenu}>Why us</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Talk to our team <ArrowUpRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true"></div>
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"></span> IT CONSULTING · JAVA DEVELOPMENT · DEDICATED OFFSHORE TEAMS</div>
            <div className="eyebrow eyebrow-sub">INDIA-BASED ENGINEERING · US & GLOBAL CLIENTS</div>
            <h1>Empowering US businesses with<br /><em>expert Java engineering talent.</em></h1>
            <p className="hero-lede">We help US businesses extend their engineering capabilities with skilled Java professionals based in India—supporting backend development, application maintenance, and long-term software delivery.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#contact">Discuss your project <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#services">Explore our services <MoveRight size={17} /></a>
            </div>
            <div className="hero-footnote"><Globe2 size={16} /> Delivery from India · Collaboration across time zones</div>
          </div>
          <div className="hero-visual">
            <img
              src="/images/team.jpg"
              alt="Fractnova Java engineers working on client projects"
            />
            <div className="image-shade"></div>
            <div className="visual-tag"><span className="status-dot"></span><div><strong>Engineering partnership</strong><small>One team. Shared outcomes.</small></div></div>
            <div className="vertical-label">FRACTNOVA / ENGINEERING</div>
          </div>
          <div className="hero-bottom-rule"><span>01</span><span>JAVA DEVELOPMENT</span><span>OFFSHORE DELIVERY</span><span>APPLICATION SUPPORT</span></div>
        </section>

        <section className="trust-strip" aria-label="Company focus">
          <div><span className="strip-number">01</span><span>Java-first expertise</span></div>
          <div><span className="strip-number">02</span><span>India-based professionals</span></div>
          <div><span className="strip-number">03</span><span>Client-led collaboration</span></div>
          <div><span className="strip-number">04</span><span>Quality-focused delivery</span></div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading">
            <div><div className="eyebrow dark-eyebrow">WHAT WE DO</div><h2>Engineering support<br />that fits your <em>roadmap.</em></h2></div>
            <p>From a focused backend task to ongoing development support, we align our work with your team, systems, and delivery priorities.</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return <article className="service-card" key={service.title}>
                <div className="service-top"><span className="service-icon"><Icon size={22} strokeWidth={1.7} /></span><span className="service-index">0{index + 1}</span></div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul>{service.points.map(point => <li key={point}><Check size={15} />{point}</li>)}</ul>
              </article>;
            })}
          </div>
        </section>

        <section className="approach-section" id="approach">
          <div className="approach-image">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1100&q=85" alt="A project team planning and discussing delivery" loading="lazy" />
            <div className="image-caption"><span>OUR DELIVERY MODEL</span><strong>Connected teams.<br />Clear priorities.</strong></div>
          </div>
          <div className="approach-content">
            <div className="eyebrow">HOW WE WORK</div>
            <h2>A practical, collaborative<br /><em>offshore model.</em></h2>
            <p className="approach-intro">Our India-based engineers work with US client teams through an agreed delivery process, communication cadence, and quality expectations.</p>
            <div className="steps">{steps.map(([num, title, text]) => <div className="step" key={num}>
              <span className="step-number">{num}</span><div><h3>{title}</h3><p>{text}</p></div>
            </div>)}</div>
          </div>
        </section>

        <section className="section why-section" id="why-us">
          <div className="section-heading">
            <div><div className="eyebrow dark-eyebrow">WHY CHOOSE US</div><h2>Java talent in India.<br />Working for <em>US clients.</em></h2></div>
            <p>Our professionals have hands-on Java experience and support live projects for our clients in the United States, as an extension of their in-house teams.</p>
          </div>
          <div className="why-grid">{reasons.map((reason, i) => <div className="why-item" key={reason}>
            <span className="service-index">0{i + 1}</span><Check size={18} /><span>{reason}</span>
          </div>)}</div>
          <div className="mv-grid">
            <article className="mv-card"><Target size={22} /><h3>Our Mission</h3><p>To empower US businesses with reliable, high-quality, and cost-effective software engineering services through skilled offshore Java development teams.</p></article>
            <article className="mv-card"><Eye size={22} /><h3>Our Vision</h3><p>To become a trusted global IT consulting partner, connecting businesses with exceptional engineering talent and delivering technology solutions that create lasting value.</p></article>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="about-heading">
            <div className="eyebrow dark-eyebrow">ABOUT FRACTNOVA</div>
            <h2>A dependable technology partner,<br /><em>from India to your team.</em></h2>
          </div>
          <div className="about-body">
            <p>Fractnova Technologies is an emerging, India-based IT consulting and software services company supporting projects for US and global clients. We provide Java engineering expertise and remote development support that can integrate with client-side architects, project managers, and engineering teams.</p>
            <p>Our India-based team collaborates with US clients, technology partners, and project teams to deliver efficient backend development. We focus on understanding requirements, maintaining code quality, meeting deadlines, and building long-term business relationships. Fractnova operates from India only and has no branches in other countries.</p>
            <p>We aim to build long-term partnerships through clear communication, technical discipline, confidentiality, and a focus on reliable software delivery.</p>
            <div className="values">
              <div><ShieldCheck size={20} /><span><strong>Quality minded</strong><small>Maintainable, dependable engineering</small></span></div>
              <div><MessageSquareText size={20} /><span><strong>Collaborative</strong><small>Open communication and alignment</small></span></div>
            </div>
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div className="cta-pattern" aria-hidden="true"></div>
          <div className="cta-content">
            <div className="eyebrow">LET'S BUILD TOGETHER</div>
            <h2>Need Java engineering<br />capacity for your <em>next project?</em></h2>
            <p>Tell us about your requirements. Let's explore how our India-based team can support your delivery goals.</p>
            <ul className="contact-list">
              <li><Mail size={16} /><span>{siteConfig.businessEmail.startsWith("REPLACE_") ? "[Business Email]" : <a href={`mailto:${siteConfig.businessEmail}`}>{siteConfig.businessEmail}</a>}</span></li>
              <li><Phone size={16} /><span>{siteConfig.businessPhone.startsWith("REPLACE_") ? "[Business Phone]" : <a href={`tel:${siteConfig.businessPhone.replace(/\s/g, "")}`}>{siteConfig.businessPhone}</a>}</span></li>
              <li><MapPin size={16} /><span>Location: Hyderabad, India</span></li>
              <li><Globe2 size={16} /><span>Service region: United States &amp; global clients</span></li>
            </ul>
            <a className="button button-light" href={siteConfig.businessEmail.startsWith("REPLACE_") ? "#contact" : `mailto:${siteConfig.businessEmail}?subject=Java%20Engineering%20Enquiry`}>Start a conversation <ArrowUpRight size={17} /></a>
          </div>
          <div className="cta-side-note">FRACTNOVA TECHNOLOGIES<br />INDIA-BASED DELIVERY · GLOBAL COLLABORATION</div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">F<span>.</span></span>
          <span className="brand-name">FRACTNOVA<small>TECHNOLOGIES</small></span>
        </a>
        <p>Java engineering and offshore software support from India.</p>
        <div className="footer-links"><a href="#services">Services</a><a href="#why-us">Why us</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        <div className="legal"><Building2 size={14} /><span>Fractnova Technologies Private Limited · CIN {siteConfig.cin} · {siteConfig.registeredAddress}</span></div>
        <div className="copyright">© {new Date().getFullYear()} Fractnova Technologies. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default App;