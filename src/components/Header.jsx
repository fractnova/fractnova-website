import React from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Brand from "./Brand.jsx";
import { navLinks } from "../data.js";
import { useActiveSection } from "../hooks/useReveal.js";

const sectionIds = navLinks.map(l => l.id);

export default function Header() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const active = useActiveSection(sectionIds);
  const close = () => setOpen(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    const onKey = e => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`header${scrolled ? " header-scrolled" : ""}`}>
      <div className="container header-inner">
        <Brand onClick={close} />
        <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="primary-nav" className={open ? "nav nav-open" : "nav"} aria-label="Primary">
          {navLinks.map(l => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? "is-active" : undefined} aria-current={active === l.id ? "true" : undefined} onClick={close}>{l.label}</a>
          ))}
          <a className="button button-dark nav-cta" href="#contact" onClick={close}>Talk to our team <ArrowUpRight size={16} /></a>
        </nav>
      </div>
    </header>
  );
}
