import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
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
          <span className="text-[#ffc83d]">of your career.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
          We're not for everyone. We're small on purpose, high-standards on
          purpose, and honest to the point of awkward. If that reads like your
          kind of studio, keep scrolling.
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
          <div className="eyebrow">Life at BuzzClub</div>
          <h2 className="heading-lg mt-4">The people behind the creative.</h2>
          <p className="mt-6 text-white/70 leading-relaxed">
            We believe great work comes from great people. We&apos;re building a
            team of creators, strategists, storytellers, and problem-solvers who
            love turning ideas into something people remember.
          </p>
        </Reveal>
        <div className="md:col-span-8 grid sm:grid-cols-2 gap-4">
          {PERKS.map((perk, i) => (
            <Reveal key={perk.title} delay={i * 0.04}>
              <div className="flex items-start gap-3 rounded-2xl border border-[#242842] p-6 h-full">
                <div
                  className="text-2xl leading-none shrink-0"
                  aria-hidden="true"
                >
                  {perk.icon}
                </div>
                <div>
                  <h3 className="font-medium text-white">{perk.title}</h3>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed">
                    {perk.text}
                  </p>
                </div>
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
          <h2 className="heading-lg mt-4">
            {JOBS.length} open positions. One growing creative team.
          </h2>
          <p className="mt-5 max-w-2xl text-white/70 leading-relaxed">
            We&apos;re building a remote-first team of creators, storytellers,
            and creative minds. If you&apos;re passionate about your craft and
            ready to work on real brands, we&apos;d love to hear from you.
          </p>
        </div>
        <a href="mailto:careers@buzzclub.in" className="btn-ghost">
          Don't see your role? Say hello <ArrowUpRight size={14} />
        </a>
      </Reveal>

      <div className="border-t border-[#242842]">
        <div className="hidden md:grid md:grid-cols-12 gap-6 items-center py-4 px-2 -mx-2 text-xs uppercase tracking-[0.16em] text-white/45">
          <div className="md:col-span-5">Position</div>
          <div className="md:col-span-3">Salary</div>
          <div className="md:col-span-3">Type</div>
        </div>
        {JOBS.map((j, i) => (
          <Reveal key={j.id} delay={i * 0.03}>
            <Link
              to="/contact"
              className="group grid md:grid-cols-12 gap-6 items-center py-6 border-b border-[#242842] hover:bg-[#0b0e19] transition-colors px-2 -mx-2"
            >
              <div className="md:col-span-5 heading-md group-hover:text-[#ffc83d] transition-colors">
                {j.title}
              </div>
              <div className="md:col-span-3 text-white/70 text-sm">
                <span className="mr-2 text-xs uppercase tracking-[0.14em] text-white/40 md:hidden">
                  Salary
                </span>
                {j.salary}
              </div>
              <div className="md:col-span-3 text-white/60 text-sm">
                <span className="mr-2 text-xs uppercase tracking-[0.14em] text-white/40 md:hidden">
                  Type
                </span>
                {j.type}
              </div>
              <div className="md:col-span-1 flex md:justify-end">
                <div className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#ffc83d] group-hover:border-[#ffc83d] group-hover:text-white transition-all">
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
              We keep an open door for people we might want to work with
              someday. Send us a note and a link to your best work.
            </p>
          </div>
          <a href="mailto:careers@buzzclub.in" className="btn-primary">
            careers@buzzclub.in <ArrowUpRight size={16} />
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
