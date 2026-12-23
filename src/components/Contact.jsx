import React from "react";
import { Mail, Phone, MapPin, Globe2, Send, CheckCircle2 } from "lucide-react";
import { siteConfig } from "../config.js";

const isSet = v => v && !v.startsWith("REPLACE_");
const empty = { name: "", email: "", company: "", service: "", message: "" };

export default function Contact() {
  const [form, setForm] = React.useState(empty);
  const [errors, setErrors] = React.useState({});
  const [status, setStatus] = React.useState("idle"); // idle | sending | sent | error

  const update = e => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email.";
    if (form.message.trim().length < 10) errs.message = "Please tell us a little more (10+ characters).";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async e => {
    e.preventDefault();
    if (!validate()) return;

    // With a form endpoint (Formspree, Web3Forms, your own API) configured, post to it.
    if (isSet(siteConfig.formEndpoint)) {
      setStatus("sending");
      try {
        const res = await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...form, _subject: `New enquiry from ${form.name}`, _template: "table", _captcha: "false" })
        });
        if (!res.ok) throw new Error(res.statusText);
        setStatus("sent");
        setForm(empty);
      } catch {
        setStatus("error");
      }
      return;
    }

    // Otherwise fall back to opening the visitor's email client.
    const body = `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nService: ${form.service}\n\n${form.message}`;
    const to = isSet(siteConfig.businessEmail) ? siteConfig.businessEmail : "";
    window.location.href = `mailto:${to}?subject=${encodeURIComponent("Project enquiry from " + form.name)}&body=${encodeURIComponent(body)}`;
  };

  const field = (name, label, props = {}) => (
    <label className={`field${errors[name] ? " has-error" : ""}`}>
      <span>{label}</span>
      {props.as === "textarea"
        ? <textarea name={name} value={form[name]} onChange={update} rows={5} aria-invalid={!!errors[name]} placeholder={props.placeholder} />
        : <input name={name} value={form[name]} onChange={update} type={props.type || "text"} autoComplete={props.autoComplete} aria-invalid={!!errors[name]} placeholder={props.placeholder} />}
      {errors[name] && <em role="alert">{errors[name]}</em>}
    </label>
  );

  return (
    <section className="section section-dark contact-section" id="contact">
      <div className="hero-glow" aria-hidden="true"></div>
      <div className="container contact-layout">
        <div className="contact-copy" data-reveal>
          <div className="eyebrow">Let's build together</div>
          <h2>Need engineering capacity for your <em>next project?</em></h2>
          <p>Tell us about your requirements. We'll reply within one business day to explore how our India-based team can support your delivery goals.</p>
          <ul className="contact-list">
            <li><Mail size={18} /><span>{isSet(siteConfig.businessEmail) ? <a href={`mailto:${siteConfig.businessEmail}`}>{siteConfig.businessEmail}</a> : "[Business Email]"}</span></li>
            <li><Phone size={18} /><span><a href={`tel:${siteConfig.businessPhone.replace(/\s/g, "")}`}>{siteConfig.businessPhone}</a></span></li>
            <li><MapPin size={18} /><span>Hyderabad, Telangana, India</span></li>
            <li><Globe2 size={18} /><span>Serving clients across the globe</span></li>
          </ul>
        </div>

        <div className="contact-card" data-reveal style={{ "--delay": "100ms" }}>
          {status === "sent" ? (
            <div className="form-success" role="status">
              <CheckCircle2 size={44} />
              <h3>Thanks — message received.</h3>
              <p>We'll be in touch within one business day.</p>
              <button className="button button-outline" onClick={() => setStatus("idle")}>Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="form-row">
                {field("name", "Full name *", { autoComplete: "name", placeholder: "Jane Smith" })}
                {field("email", "Work email *", { type: "email", autoComplete: "email", placeholder: "fractnova@company.com" })}
              </div>
              <div className="form-row">
                {field("company", "Company", { autoComplete: "organization", placeholder: "Company name" })}
                <label className="field">
                  <span>Service of interest</span>
                  <select name="service" value={form.service} onChange={update}>
                    <option value="">Select a service</option>
                    <option>Custom Software Development</option>
                    <option>Dedicated Engineering Team</option>
                    <option>IT Consulting &amp; Engineering</option>
                    <option>Application Support</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
              </div>
              {field("message", "Project details *", { as: "textarea", placeholder: "Tell us about your project, stack, and timeline…" })}
              {status === "error" && <p className="form-error" role="alert">Something went wrong. Please try again or email us directly.</p>}
              <button className="button button-accent button-block" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : <>Send enquiry <Send size={17} /></>}
              </button>
              <small className="form-note">We respect your privacy and only use these details to respond to your enquiry.</small>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
