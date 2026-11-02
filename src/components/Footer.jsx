import { Building2, ArrowUp } from "lucide-react";
import Brand from "./Brand.jsx";
import { navLinks, services } from "../data.js";
import { siteConfig } from "../config.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-about">
            <Brand className="footer-brand" />
            <p>Java engineering and offshore software support from India, for US and global clients.</p>
          </div>
          <div>
            <h4>Company</h4>
            <ul>{navLinks.map(l => <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>)}<li><a href="#contact">Contact</a></li></ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>{services.map(s => <li key={s.title}><a href="#services">{s.title}</a></li>)}</ul>
          </div>
        </div>
        <div className="legal"><Building2 size={15} /><span>Fractnova Technologies Private Limited · CIN {siteConfig.cin} · {siteConfig.registeredAddress}</span></div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Fractnova Technologies. All rights reserved.</span>
          <a href="#home" className="back-top">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  );
}
