import React, { useState } from "react";
import { ArrowUpRight, Check, Phone, MapPin } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { CONTACT } from "../mock/mock";

function Header() {
  return (
    <section className="section pb-6">
      <Reveal>
        <div className="eyebrow">Say hello</div>
        <h1 className="heading-xl mt-6">
          Let's make <br />
          <span className="text-[#ffc83d]">some noise.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
          Tell us what you're working on. We reply to every enquiry within one
          business day — usually with too many questions.
        </p>
      </Reveal>
    </section>
  );
}

function Form() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    try {
      const response = await fetch("https://formspree.io/f/xkjwnepd", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...form, _subject: "New Buzz Club enquiry" }),
      });
      if (!response.ok) throw new Error("Form submission failed");
      setSent(true);
      setForm({ name: "", email: "", company: "", message: "" });
      setTimeout(() => setSent(false), 6000);
    } catch {
      setError(
        "We couldn't send that just now. Please try again or email us directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section pt-4">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-7">
          <form onSubmit={onSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-name" className="eyebrow block mb-3">
                  Your name
                </label>
                <input
                  required
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border-b border-[#242842] pb-3 text-lg focus:outline-none focus:border-[#ffc83d] transition-colors"
                  placeholder="Ada Lovelace"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="eyebrow block mb-3">
                  Your email
                </label>
                <input
                  required
                  type="email"
                  id="contact-email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border-b border-[#242842] pb-3 text-lg focus:outline-none focus:border-[#ffc83d] transition-colors"
                  placeholder="Your email address"
                />
              </div>
            </div>
            <div>
              <label htmlFor="contact-company" className="eyebrow block mb-3">
                Company
              </label>
              <input
                id="contact-company"
                name="company"
                autoComplete="organization"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full bg-transparent border-b border-[#242842] pb-3 text-lg focus:outline-none focus:border-[#ffc83d] transition-colors"
                placeholder="Buzz-worthy Co."
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="eyebrow block mb-3">
                Tell us about the project
              </label>
              <textarea
                required
                rows={5}
                id="contact-message"
                name="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent border-b border-[#242842] pb-3 text-lg focus:outline-none focus:border-[#ffc83d] transition-colors resize-none"
                placeholder="We're launching a new... "
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={isSubmitting || sent}
                className="btn-primary disabled:opacity-60"
              >
                {isSubmitting
                  ? "Sending…"
                  : sent
                    ? "Message sent"
                    : "Send enquiry"}{" "}
                <ArrowUpRight size={16} />
              </button>
              {error && (
                <div role="alert" className="text-red-300 text-sm">
                  {error}
                </div>
              )}
              {sent && (
                <div
                  role="status"
                  className="inline-flex items-center gap-2 text-[#ffc83d]"
                >
                  <Check size={16} /> Got it — we'll be in touch within a
                  business day.
                </div>
              )}
            </div>
          </form>
        </Reveal>

        <Reveal className="md:col-span-5" delay={0.1}>
          <div className="rounded-3xl border border-[#242842] p-8 md:p-10 space-y-8">
            <div>
              <div className="eyebrow">New business</div>
              <a
                href={`mailto:${CONTACT.emailNew}`}
                className="heading-md mt-3 block hover:text-[#ffc83d] transition-colors"
              >
                {CONTACT.emailNew}
              </a>
            </div>
            <div>
              <div className="eyebrow">General</div>
              <a
                href={`mailto:${CONTACT.emailGeneral}`}
                className="text-lg mt-2 block text-white/80 hover:text-[#ffc83d] transition-colors"
              >
                {CONTACT.emailGeneral}
              </a>
            </div>
            <div>
              <div className="eyebrow">Careers</div>
              <a
                href={`mailto:${CONTACT.emailPress}`}
                className="text-lg mt-2 block text-white/80 hover:text-[#ffc83d] transition-colors"
              >
                {CONTACT.emailPress}
              </a>
            </div>
            <div>
              <div className="eyebrow">Help</div>
              <a
                href={`mailto:${CONTACT.emailHelp}`}
                className="text-lg mt-2 block text-white/80 hover:text-[#ffc83d] transition-colors"
              >
                {CONTACT.emailHelp}
              </a>
            </div>
            <div className="divider" />
            <div className="grid grid-cols-1 gap-6">
              {[CONTACT.address].map((a) => (
                <div key={a.city} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#ffc83d]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={14} className="text-[#ffc83d]" />
                  </div>
                  <div>
                    <div className="font-medium">{a.city}</div>
                    {a.lines.map((l) => (
                      <div key={l} className="text-white/60 text-sm">
                        {l}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#ffc83d]/10 flex items-center justify-center shrink-0">
                  <Phone size={14} className="text-[#ffc83d]" />
                </div>
                <a href="tel:+916203008542" className="text-white/80">
                  {CONTACT.phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <PageShell>
      <Header />
      <Form />
    </PageShell>
  );
}
