import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Plus, Minus } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import Marquee from "../components/Marquee";
import { SERVICES, FAQS, MARQUEE_ITEMS } from "../mock/mock";

function Header() {
  return (
    <section className="section pb-10">
      <Reveal>
        <div className="eyebrow">What we do</div>
        <h1 className="heading-xl mt-6">
          Six disciplines. <br />
          <span className="text-[#ffc83d]">One relentless</span> team.
        </h1>
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
          We're a full-service creative studio — which is a fancy way of saying we can
          take an idea from a napkin to a nationwide launch without changing partners.
        </p>
      </Reveal>
    </section>
  );
}

function ServiceList() {
  return (
    <section className="section pt-0">
      <div className="border-t border-[#242842]">
        {SERVICES.map((s, i) => {
          const reverse = i % 2 === 1;
          return (
            <Reveal key={s.id} delay={0.02}>
              <div className="group grid md:grid-cols-12 gap-8 py-14 md:py-20 border-b border-[#242842] items-center">
                <div className={`md:col-span-6 ${reverse ? "md:order-2" : ""}`}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="block relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#242842]"
                  >
                    <img
                      src={s.image}
                      alt={s.title}
                      className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform [transition-duration:800ms] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute top-5 left-5 chip bg-black/40">{s.id}</div>
                    <div className="absolute bottom-5 left-5 text-xs uppercase tracking-[0.24em] text-white/70">
                      {s.title.split(" ")[0].toUpperCase()}
                    </div>
                  </Link>
                </div>
                <div className={`md:col-span-6 ${reverse ? "md:order-1" : ""}`}>
                  <div className="text-white/40 font-display text-2xl">{s.id}</div>
                  <Link
                    to={`/services/${s.slug}`}
                    className="block heading-lg mt-4 group-hover:text-[#ffc83d] transition-colors"
                  >
                    {s.title}
                  </Link>
                  <div className="text-white/60 mt-3 text-lg">{s.tagline}</div>
                  <p className="text-white/70 mt-6 leading-relaxed max-w-xl">{s.description}</p>
                  <div className="grid sm:grid-cols-2 gap-2 mt-8 max-w-xl">
                    {s.bullets.map((b) => (
                      <div key={b} className="flex items-center gap-2 text-sm text-white/80">
                        <div className="w-5 h-5 rounded-full bg-[#ffc83d]/15 flex items-center justify-center shrink-0">
                          <Check size={12} className="text-[#ffc83d]" />
                        </div>
                        {b}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-6 mt-8">
                    <Link to={`/services/${s.slug}`} className="btn-ghost">
                      Explore {s.title.split(" ")[0]} <ArrowUpRight size={14} />
                    </Link>
                    <Link to="/contact" className="text-sm text-[#ffc83d] hover-underline">
                      Enquire about this
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function PackagesStrip() {
  return (
    <section className="py-6 border-y border-[#242842]">
      <Marquee items={MARQUEE_ITEMS} size="md" accent reverse />
    </section>
  );
}

function Engagements() {
  const models = [
    {
      name: "Sprint",
      time: "2–6 weeks",
      desc: "A focused push on a single deliverable — launch film, landing page, positioning workshop.",
      from: "£18k",
    },
    {
      name: "Project",
      time: "2–4 months",
      desc: "A fully scoped brief, from strategy through delivery. Ideal for rebrands, campaigns and product launches.",
      from: "£60k",
    },
    {
      name: "Retainer",
      time: "6–12 months",
      desc: "An embedded creative & growth team. Your creative and marketing engine, on tap.",
      from: "£25k / mo",
      recommended: true,
    },
  ];

  return (
    <section className="section">
      <Reveal>
        <div className="eyebrow">How we work</div>
        <h2 className="heading-lg mt-6 max-w-3xl">Three ways to work with Buzz Club.</h2>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-5 mt-12">
        {models.map((m, i) => (
          <Reveal key={m.name} delay={i * 0.08}>
            <div
              className={`rounded-3xl border p-8 h-full relative overflow-hidden ${
                m.recommended
                  ? "border-[#ffc83d]/60 bg-[#ffc83d]/[0.04]"
                  : "border-[#242842] bg-[#0b0e19]"
              }`}
            >
              {m.recommended && (
                <div className="absolute top-4 right-4 chip bg-[#ffc83d] text-white border-transparent">
                  Most partners choose this
                </div>
              )}
              <div className="heading-md">{m.name}</div>
              <div className="text-white/60 mt-2">{m.time}</div>
              <p className="text-white/70 mt-6 leading-relaxed">{m.desc}</p>
              <div className="divider my-8" />
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-white/40">Starting at</div>
                  <div className="font-display text-3xl mt-1">{m.from}</div>
                </div>
                <Link to="/contact" className="btn-ghost">
                  Enquire <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section pt-0">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-4">
          <div className="eyebrow">FAQs</div>
          <h2 className="heading-lg mt-6">Answers to what everyone asks.</h2>
        </Reveal>
        <div className="md:col-span-8">
          {FAQS.map((f, i) => {
            const active = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <button
                  onClick={() => setOpen(active ? -1 : i)}
                  className="w-full text-left border-b border-[#242842] py-6 group"
                >
                  <div className="flex items-center justify-between gap-6">
                    <div className="heading-md group-hover:text-[#ffc83d] transition-colors">{f.q}</div>
                    <div className="shrink-0 w-10 h-10 rounded-full border border-[#242842] flex items-center justify-center">
                      {active ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      active ? "max-h-40 mt-4" : "max-h-0"
                    }`}
                  >
                    <p className="text-white/70 leading-relaxed max-w-2xl">{f.a}</p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <PageShell>
      <Header />
      <PackagesStrip />
      <ServiceList />
      <Engagements />
      <FAQ />
    </PageShell>
  );
}
