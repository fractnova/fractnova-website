export default function SectionHeading({ eyebrow, title, intro, light = false, center = false }) {
  return (
    <div className={`section-heading${center ? " is-center" : ""}${light ? " is-light" : ""}`} data-reveal>
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {intro && <p>{intro}</p>}
    </div>
  );
}
