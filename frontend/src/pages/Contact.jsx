import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowUpRight, ArrowRight, Check, Clock3, Loader2, Mail,
  MapPin, MessageSquare, Phone, Plus, Send,
} from "lucide-react";
import PageShell from "../components/PageShell";
import { Rise, SectionLabel } from "../components/StudioElements";
import { CONTACT, JOBS } from "../mock/mock";
import PrivacyNotice, { privacyNoticeVersion } from "../components/PrivacyNotice";

const EMPTY_FORM = { name: "", email: "", company: "", message: "" };
const LABELS = { name: "Your name", email: "Email address", message: "Your message" };

export function validateEnquiry(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please tell us your name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email, such as you@company.com.";
  }
  if (!values.message.trim()) errors.message = "Tell us a little about what you have in mind.";
  return errors;
}

function ContactDetails() {
  const emails = [
    ["New projects", CONTACT.emailNew],
    ["General enquiries", CONTACT.emailGeneral],
    ["Join the team", CONTACT.emailPress],
    ["Need a hand?", CONTACT.emailHelp],
  ];
  return (
    <aside className="contact-sidebar" aria-label="Other ways to reach Buzz Club">
      <Rise className="contact-direct">
        <span className="contact-kicker">GOOD CONVERSATIONS, ANYWHERE.</span>
        <h2>More of a<br />{" "}<span>hello person?</span></h2>
        <p>So are we. Drop us a line, give us a call, or start with a message.</p>
        <a className="contact-call" href={"tel:" + CONTACT.phone.replace(/\s/g, "")}>
          <span className="contact-icon"><Phone size={20} aria-hidden="true" /></span>
          <span><small>LET’S TALK</small><strong>{CONTACT.phone}</strong></span>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
        <a className="contact-whatsapp" href="https://wa.me/916203008542" target="_blank" rel="noopener noreferrer">
          <MessageSquare size={17} aria-hidden="true" /> Say hello on WhatsApp
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </Rise>
      <Rise className="contact-email-list" delay={0.05}>
        {emails.map(([label, email]) => (
          <a href={"mailto:" + email} key={email}>
            <span><small>{label}</small><strong>{email}</strong></span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        ))}
      </Rise>
      <Rise className="contact-location" delay={0.1}>
        <MapPin size={22} aria-hidden="true" />
        <div>
          <span className="contact-kicker">ROOTED IN PATNA. WORKING EVERYWHERE.</span>
          <h3>{CONTACT.address.city}</h3>
          <address>{CONTACT.address.lines.map(line => <span key={line}>{line}</span>)}</address>
          <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CONTACT.address.lines.join(", "))}
            target="_blank" rel="noopener noreferrer">
            Find us on the map <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </Rise>
    </aside>
  );
}

function EnquiryForm({ role }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [attempted, setAttempted] = useState(false);
  const [serverError, setServerError] = useState("");
  const errorSummary = useRef(null);
  const successPanel = useRef(null);
  const formStart = useRef(null);
  const request = useRef(null);
  const mounted = useRef(true);
  const submitting = status === "sending";

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      request.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (status === "success") successPanel.current?.focus();
  }, [status]);

  useEffect(() => {
    if (serverError) errorSummary.current?.focus();
  }, [serverError]);

  const updateField = (name, value) => {
    const next = { ...form, [name]: value };
    setForm(next);
    if (errors[name]) setErrors(current => ({ ...current, [name]: validateEnquiry(next)[name] }));
  };

  const checkField = name => {
    setErrors(current => ({ ...current, [name]: validateEnquiry(form)[name] }));
  };

  const submit = async event => {
    event.preventDefault();
    if (request.current) return;
    if (!event.currentTarget.elements.namedItem("privacy-consent").reportValidity()) return;
    setAttempted(true);
    const validation = validateEnquiry(form);
    setErrors(validation);
    setServerError("");
    if (Object.keys(validation).length) {
      requestAnimationFrame(() => errorSummary.current?.focus());
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort(), 20000);
    setStatus("sending");
    try {
      const values = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, value.trim()]));
      const response = await fetch("https://formspree.io/f/xkjwnepd", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          ...(role ? { role } : {}),
          consent: role ? "application" : "enquiry",
          privacy_notice_version: privacyNoticeVersion,
          _subject: role ? "Buzz Club application: " + role : "New Buzz Club enquiry",
        }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Submission failed");
      if (mounted.current) {
        setForm(EMPTY_FORM);
        setStatus("success");
      }
    } catch (error) {
      if (mounted.current) {
        setStatus("idle");
        setServerError(error.name === "AbortError"
          ? "We couldn’t confirm your message was sent because the request timed out. Try again, or email us directly."
          : "We couldn’t send your message just now. Your details are still here — please try again, or email us directly.");
      }
    } finally {
      clearTimeout(timeout);
      request.current = null;
    }
  };

  const reset = () => {
    setStatus("idle");
    setErrors({});
    setAttempted(false);
    requestAnimationFrame(() => formStart.current?.focus());
  };

  if (status === "success") {
    return (
      <div className="contact-form-card contact-success" role="status" tabIndex={-1} ref={successPanel}>
        <span className="contact-success-icon"><Check size={32} strokeWidth={1.5} aria-hidden="true" /></span>
        <span className="contact-kicker">THE CONVERSATION HAS STARTED.</span>
        <h2>You’re on<br />our radar.</h2>
        <p>Thanks for reaching out. Your {role ? "application" : "message"} is with the Buzz Club team. We’ll get back to you by email.</p>
        <button className="contact-submit" type="button" onClick={reset}>Send another message <Plus size={19} aria-hidden="true" /></button>
        <Link className="contact-success-link" to="/work">Get to know our work <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    );
  }

  const errorFields = Object.entries(errors).filter(([, error]) => error);
  const fields = [
    { name: "name", label: "Your name", placeholder: "What should we call you?", autoComplete: "name", maxLength: 120 },
    { name: "email", label: "Email address", placeholder: "you@company.com", type: "email", autoComplete: "email", maxLength: 254 },
    { name: "company", label: "Company", placeholder: "Your brand or business", autoComplete: "organization", optional: true, maxLength: 200 },
  ];
  return (
    <form className="contact-form-card" onSubmit={submit} noValidate aria-busy={submitting} aria-labelledby="enquiry-title">
      <div className="contact-form-heading">
        <div>
          <span className="contact-kicker">{role ? "JOIN THE CLUB" : "START SOMETHING GOOD"}</span>
          <h2 id="enquiry-title">{role ? "Your next chapter." : "Tell us your idea."}</h2>
          <p>{role ? "A little about you. A link to your work. Let’s connect." : "Big plans or a first thought. We’re all ears."}</p>
        </div>
        <span className="contact-form-symbol"><ArrowUpRight size={27} strokeWidth={1.5} aria-hidden="true" /></span>
      </div>
      {role && <p className="contact-role-note"><span>Applying for</span> {role}</p>}
      {((attempted && errorFields.length > 0) || serverError) && (
        <div className="contact-error-summary" ref={errorSummary} role="alert" tabIndex={-1}>
          {serverError ? <><p>{serverError}</p><a href={"mailto:" + (role ? CONTACT.emailPress : CONTACT.emailGeneral)}>Email {role ? CONTACT.emailPress : CONTACT.emailGeneral}</a></>
            : <><strong>A quick check before we send.</strong><ul>{errorFields.map(([name, error]) => (
              <li key={name}><a href={"#contact-" + name} onClick={event => { event.preventDefault(); document.getElementById("contact-" + name)?.focus(); }}>{LABELS[name]}: {error}</a></li>
            ))}</ul></>}
        </div>
      )}
      <div className="contact-fields">
        {fields.map(field => (
          <div key={field.name} className={"contact-field" + (field.optional ? " contact-field--wide" : "")}>
            <label htmlFor={"contact-" + field.name}>{field.label}<span>{field.optional ? "Optional" : "Required"}</span></label>
            <input id={"contact-" + field.name} name={field.name} ref={field.name === "name" ? formStart : undefined}
              type={field.type || "text"} autoComplete={field.autoComplete} required={!field.optional}
              placeholder={field.placeholder} maxLength={field.maxLength} disabled={submitting} value={form[field.name]}
              onChange={event => updateField(field.name, event.target.value)} onBlur={() => checkField(field.name)}
              aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name] ? "contact-" + field.name + "-error" : undefined} />
            {errors[field.name] && <p className="contact-field-error" id={"contact-" + field.name + "-error"}>{errors[field.name]}</p>}
          </div>
        ))}
        <div className="contact-field contact-field--wide">
          <label htmlFor="contact-message">{role ? "Tell us about yourself" : "What do you have in mind?"}<span>Required</span></label>
          <textarea id="contact-message" name="message" required rows={5} maxLength={5000} disabled={submitting}
            placeholder={role ? "A little about you, your experience, and a link to your portfolio…" : "Tell us about your brand, your idea, or the challenge you’d like to solve…"}
            value={form.message} onChange={event => updateField("message", event.target.value)} onBlur={() => checkField("message")}
            aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"} />
          {errors.message ? <p className="contact-field-error" id="contact-message-error">{errors.message}</p>
            : <p className="contact-field-hint" id="contact-message-hint">{role ? "Include a portfolio link if you have one." : "No formal brief needed. Start wherever you are."}</p>}
        </div>
      </div>
      <PrivacyNotice purpose={role ? "application" : "enquiry"} id="contact-privacy-notice" />
      <label className="mb-4 flex items-start gap-2 text-sm">
        <input type="checkbox" name="privacy-consent" required aria-describedby="contact-privacy-notice" className="mt-1 accent-[#ffc83d]" />
        <span>I agree to Buzz Club using these details to {role ? "review and respond to my application" : "respond to my enquiry"}.</span>
      </label>
      <div className="contact-form-bottom">
        <button type="submit" className="contact-submit" disabled={submitting}>
          {submitting ? "Sending your message…" : role ? "Send application" : "Send your message"}
          <span>{submitting ? <Loader2 size={19} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}</span>
        </button>
      </div>
    </form>
  );
}

export default function Contact() {
  const [params] = useSearchParams();
  const role = JOBS.find(job => job.title === params.get("role"))?.title;
  return (
    <PageShell className="contact-page">
      <section className="studio-container contact-hero">
        <Rise>
          <SectionLabel number="SAY HELLO">A good place to begin</SectionLabel>
          <h1>GOOD THINGS.<br /><span>START HERE.</span></h1>
        </Rise>
        <Rise className="contact-hero-aside" delay={0.08}>
          <p>A new brand. A bigger ambition. An idea you can’t stop thinking about. Let’s see where it takes us.</p>
          <span><Clock3 size={16} aria-hidden="true" /> We aim to reply within one business day.</span>
        </Rise>
      </section>
      <section className="studio-container contact-layout" aria-label="Get in touch">
        <Rise><EnquiryForm role={role} /></Rise>
        <ContactDetails />
      </section>
      <section className="studio-container contact-signoff">
        <Mail size={23} aria-hidden="true" />
        <p>Small team. Big ideas.<br /><span>A real conversation on the other side.</span></p>
        <Link to="/about">Meet Buzz Club <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </section>
    </PageShell>
  );
}
