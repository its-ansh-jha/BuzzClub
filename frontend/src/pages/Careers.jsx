import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Briefcase, Check } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { JOBS, PERKS } from "../mock/mock";

function Header() {
  return (
    <section className="section pb-8">
      <Reveal>
        <div className="eyebrow">Careers</div>
        <h1 className="heading-xl mt-6">
          Do the best work <br />
          <span className="text-[#8b4dff]">of your career.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
          We're not for everyone. We're small on purpose, high-standards on purpose, and honest to the point of awkward.
          If that reads like your kind of studio, keep scrolling.
        </p>
      </Reveal>
    </section>
  );
}

function Perks() {
  return (
    <section className="section pt-0">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-4">
          <div className="eyebrow">Life at Buzz</div>
          <h2 className="heading-lg mt-4">The perks aren't the point.</h2>
          <p className="mt-6 text-white/70 leading-relaxed">
            But they should still be great. Here's what shows up in every offer letter.
          </p>
        </Reveal>
        <div className="md:col-span-8 grid sm:grid-cols-2 gap-4">
          {PERKS.map((p, i) => (
            <Reveal key={p} delay={i * 0.04}>
              <div className="flex items-start gap-3 rounded-2xl border border-[#242842] p-6 h-full">
                <div className="w-8 h-8 rounded-full bg-[#8b4dff]/15 flex items-center justify-center shrink-0">
                  <Check size={14} className="text-[#8b4dff]" />
                </div>
                <div className="text-white/80 leading-relaxed">{p}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Roles() {
  return (
    <section className="section pt-0">
      <Reveal className="flex items-end justify-between mb-10 flex-wrap gap-4">
        <div>
          <div className="eyebrow">Open roles</div>
          <h2 className="heading-lg mt-4">{JOBS.length} openings, right now.</h2>
        </div>
        <a href="mailto:careers@buzzclub.studio" className="btn-ghost">
          Don't see your role? Say hello <ArrowUpRight size={14} />
        </a>
      </Reveal>

      <div className="border-t border-[#242842]">
        {JOBS.map((j, i) => (
          <Reveal key={j.id} delay={i * 0.03}>
            <Link
              to="/contact"
              className="group grid md:grid-cols-12 gap-6 items-center py-6 border-b border-[#242842] hover:bg-[#0b0e19] transition-colors px-2 -mx-2"
            >
              <div className="md:col-span-5 heading-md group-hover:text-[#8b4dff] transition-colors">
                {j.title}
              </div>
              <div className="md:col-span-2 flex items-center gap-2 text-white/60 text-sm">
                <Briefcase size={14} /> {j.dept}
              </div>
              <div className="md:col-span-3 flex items-center gap-2 text-white/60 text-sm">
                <MapPin size={14} /> {j.location}
              </div>
              <div className="md:col-span-1 chip w-fit">{j.type}</div>
              <div className="md:col-span-1 flex md:justify-end">
                <div className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#8b4dff] group-hover:border-[#8b4dff] group-hover:text-white transition-all">
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="section pt-0">
      <Reveal>
        <div className="rounded-[32px] border border-[#242842] bg-gradient-to-br from-[#0b0e19] to-[#0A0A0A] p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="eyebrow">General applications</div>
            <div className="heading-lg mt-4 max-w-2xl">
              Freelancers, collaborators, misfits welcome.
            </div>
            <p className="mt-6 max-w-xl text-white/70 leading-relaxed">
              We keep an open door for people we might want to work with someday. Send us a note and a link to your best work.
            </p>
          </div>
          <a href="mailto:careers@buzzclub.studio" className="btn-primary">
            careers@buzzclub.studio <ArrowUpRight size={16} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default function Careers() {
  return (
    <PageShell>
      <Header />
      <Perks />
      <Roles />
      <CTA />
    </PageShell>
  );
}
