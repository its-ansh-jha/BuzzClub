import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import Globe3D from "../components/Globe3D";
import { STATS, VALUES, INDUSTRIES } from "../mock/mock";

function Header() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute right-0 top-10 w-[420px] h-[420px] md:w-[540px] md:h-[540px] opacity-70 md:opacity-95 -mr-16 md:mr-0">
        <Globe3D />
      </div>
      <div className="section relative z-10">
        <Reveal>
          <div className="eyebrow">About Buzz Club</div>
          <h1 className="heading-xl mt-6 max-w-4xl">
            We build brands that <span className="text-[#ffc83d]">refuse to be ignored.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
            Buzz Club is an independent creative studio helping challenger brands and category leaders show up sharper across every channel that matters — from search to social to storefront.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="section pt-0">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-4">
          <div className="eyebrow">Our story</div>
        </Reveal>
        <Reveal className="md:col-span-8" delay={0.1}>
          <p className="heading-md text-white/90">
            From One Freelancer to a Team of 10.
          </p>
          <p className="mt-8 text-white/70 text-lg leading-relaxed max-w-3xl">
            A year ago, it started with nothing more than a laptop, a vision, and a passion for creativity.
          </p>
          <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-3xl">
            Today, that vision has grown into a 10-member creative team helping businesses turn their ideas into brands that people notice, remember, and connect with.
          </p>
          <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-3xl">
            We believe great marketing isn’t just about looking good — it’s about creating an identity, telling a story, and making an impact.
          </p>
          <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-3xl">
            From branding and content creation to social media and digital marketing, we bring strategy, creativity, and execution together to build brands that stand out.
          </p>
          <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-3xl">
            One year in. Ten minds strong. And we’re only getting started.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function StatsBlock() {
  return (
    <section className="py-16 border-y border-[#242842]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div>
              <div className="number-huge">
                {s.number}
                <span className="text-white">{s.suffix}</span>
              </div>
              <div className="text-white/60 text-sm mt-2">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="section">
      <Reveal className="mb-12">
        <div className="eyebrow">WHAT WE STAND FOR</div>
        <h2 className="heading-lg mt-4 max-w-3xl">We don’t just create content. We create attention.</h2>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-4">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.06}>
            <div className="rounded-3xl border border-[#242842] p-8 h-full hover:border-[#ffc83d]/40 transition-colors">
              <div className="heading-md">{v.title}</div>
              <p className="text-white/70 mt-4 leading-relaxed max-w-lg">{v.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function IndustriesBlock() {
  return (
    <section className="section pt-0">
      <Reveal className="mb-10">
        <div className="eyebrow">Industries</div>
        <h2 className="heading-lg mt-4 max-w-3xl">
          Where we show up <span className="text-outline-yellow">most often.</span>
        </h2>
      </Reveal>
      <div className="flex flex-wrap gap-3">
        {INDUSTRIES.map((ind, i) => (
          <Reveal key={ind} delay={i * 0.02}>
            <div className="chip text-[13px] py-2 px-4">{ind}</div>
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
        <div className="rounded-[32px] border border-[#242842] p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="eyebrow">Let's make some noise</div>
            <div className="heading-lg mt-4 max-w-2xl">
              Think we might be a fit? Say hello.
            </div>
          </div>
          <Link to="/contact" className="btn-primary">
            Start a project <ArrowUpRight size={16} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function About() {
  return (
    <PageShell>
      <Header />
      <Story />
      <StatsBlock />
      <Values />
      <IndustriesBlock />
      <CTA />
    </PageShell>
  );
}
