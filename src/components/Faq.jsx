import React from "react";
import { Plus } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import { faqs } from "../data.js";

export default function Faq() {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="section section-tint" id="faq">
      <div className="container faq-layout">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Questions clients<br /><em>often ask.</em></>}
          intro="Can't find what you're looking for? Send us a message and we'll get back to you."
        />
        <div className="faq-list" data-reveal>
          {faqs.map(({ q, a }, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq-item${isOpen ? " is-open" : ""}`} key={q}>
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{q}</span><Plus size={20} />
                  </button>
                </h3>
                <div className="faq-answer" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div><p>{a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
