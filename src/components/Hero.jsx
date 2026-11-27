import { ArrowUpRight, MoveRight, Globe2, ShieldCheck, Clock4, Code2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="hero-glow" aria-hidden="true"></div>
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="pill"><span className="status-dot"></span> India-based software engineering for clients worldwide</div>
          <h1>Expert software engineers,<br /><em>working as part of your team.</em></h1>
          <p className="hero-lede">We help businesses around the world extend their engineering capacity with skilled professionals in India — across Java, .NET, Python, JavaScript, Cloud, and more — supporting development, application maintenance, and long-term software delivery.</p>
          <div className="hero-actions">
            <a className="button button-accent" href="#contact">Discuss your project <ArrowUpRight size={18} /></a>
            <a className="text-link" href="#services">Explore our services <MoveRight size={18} /></a>
          </div>
          <ul className="hero-points">
            <li><Code2 size={17} /> Multi-platform expertise</li>
            <li><Clock4 size={17} /> Flexible time-zone overlap</li>
            <li><ShieldCheck size={17} /> NDA-backed confidentiality</li>
          </ul>
        </div>
        <div className="hero-visual">
          <div className="hero-frame">
            <img src="/images/team.jpg" alt="Fractnova engineers working on client projects" fetchpriority="high" />
            <div className="image-shade"></div>
          </div>
          <div className="float-card float-card-top">
            <span className="float-icon"><Globe2 size={18} /></span>
            <div><strong>Hyderabad → Worldwide</strong><small>Remote delivery across time zones</small></div>
          </div>
          <div className="float-card float-card-bottom code-card" aria-hidden="true">
            <span className="code-dots"><i></i><i></i><i></i></span>
            <code><b>@RestController</b><br />public class <em>OrderApi</em> {"{"}<br />&nbsp;&nbsp;// built to last<br />{"}"}</code>
          </div>
        </div>
      </div>
    </section>
  );
}
