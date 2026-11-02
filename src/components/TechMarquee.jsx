import { techStack } from "../data.js";

export default function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <section className="marquee" aria-label="Technologies we work with">
      <div className="container marquee-label">Technologies we work with</div>
      <div className="marquee-track">
        <ul className="marquee-list">
          {items.map((t, i) => <li key={i} aria-hidden={i >= techStack.length ? "true" : undefined}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
