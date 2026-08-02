import React, { useState } from "react";
import { ArrowUpRight, Check, Mail, Phone, MapPin } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { CONTACT, SERVICES } from "../mock/mock";

const BUDGETS = ["< \u20b95L", "\u20b95L \u2013 \u20b915L", "\u20b915L \u2013 \u20b950L", "\u20b950L+"];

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
          Tell us what you're working on. We reply to every enquiry within one business day — usually with too many questions.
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
    services: [],
    budget: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const toggleService = (s) => {
    setForm((f) => ({
      ...f,
      services: f.services.includes(s)
        ? f.services.filter((x) => x !== s)
        : [...f.services, s],
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // Frontend-only mock — stash in localStorage so it feels real
    const store = JSON.parse(localStorage.getItem("buzz_leads") || "[]");
    store.push({ ...form, at: new Date().toISOString() });
    localStorage.setItem("buzz_leads", JSON.stringify(store));
    setSent(true);
    setForm({ name: "", email: "", company: "", services: [], budget: "", message: "" });
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section className="section pt-4">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-7">
          <form onSubmit={onSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="eyebrow block mb-3">Your name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border-b border-[#242842] pb-3 text-lg focus:outline-none focus:border-[#ffc83d] transition-colors"
                  placeholder="Ada Lovelace"
                />
              </div>
              <div>
                <label className="eyebrow block mb-3">Your email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border-b border-[#242842] pb-3 text-lg focus:outline-none focus:border-[#ffc83d] transition-colors"
                  placeholder="Your email address"
                />
              </div>
            </div>
            <div>
              <label className="eyebrow block mb-3">Company</label>
              <input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full bg-transparent border-b border-[#242842] pb-3 text-lg focus:outline-none focus:border-[#ffc83d] transition-colors"
                placeholder="Buzz-worthy Co."
              />
            </div>

            <div>
              <label className="eyebrow block mb-4">What can we help with?</label>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((s) => {
                  const active = form.services.includes(s.title);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleService(s.title)}
                      className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                        active
                          ? "bg-[#ffc83d] text-white border-[#ffc83d]"
                          : "border-[#242842] text-white/70 hover:border-white/40"
                      }`}
                    >
                      {s.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="eyebrow block mb-4">Rough budget</label>
              <div className="flex flex-wrap gap-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setForm({ ...form, budget: b })}
                    className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                      form.budget === b
                        ? "bg-[#ffc83d] text-white border-[#ffc83d]"
                        : "border-[#242842] text-white/70 hover:border-white/40"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="eyebrow block mb-3">Tell us about the project</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-transparent border-b border-[#242842] pb-3 text-lg focus:outline-none focus:border-[#ffc83d] transition-colors resize-none"
                placeholder="We're launching a new... "
              />
            </div>

            <div className="flex items-center gap-4">
              <button type="submit" className="btn-primary">
                Send enquiry <ArrowUpRight size={16} />
              </button>
              {sent && (
                <div className="inline-flex items-center gap-2 text-[#ffc83d]">
                  <Check size={16} /> Got it — we'll be in touch within a business day.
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
              <div className="eyebrow">Press</div>
              <a
                href={`mailto:${CONTACT.emailPress}`}
                className="text-lg mt-2 block text-white/80 hover:text-[#ffc83d] transition-colors"
              >
                {CONTACT.emailPress}
              </a>
            </div>
            <div className="divider" />
            <div className="grid grid-cols-1 gap-6">
              {[CONTACT.address, CONTACT.address2].map((a) => (
                <div key={a.city} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#ffc83d]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={14} className="text-[#ffc83d]" />
                  </div>
                  <div>
                    <div className="font-medium">{a.city}</div>
                    {a.lines.map((l) => (
                      <div key={l} className="text-white/60 text-sm">{l}</div>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#ffc83d]/10 flex items-center justify-center shrink-0">
                  <Phone size={14} className="text-[#ffc83d]" />
                </div>
                <div className="text-white/80">{CONTACT.phone}</div>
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
