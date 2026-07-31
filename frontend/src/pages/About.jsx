import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import OrbitScene from "../components/OrbitScene";
import Globe3D from "../components/Globe3D";
import SketchfabGlobe from "../components/SketchfabGlobe";
import { STATS, VALUES, TEAM, INDUSTRIES } from "../mock/mock";

function Header() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute right-0 top-10 w-[540px] h-[540px] hidden md:block opacity-95">
        <SketchfabGlobe />
      </div>
      <div className="section relative z-10">
        <Reveal>
          <div className="eyebrow">About Buzz Club</div>
          <h1 className="heading-xl mt-6 max-w-4xl">
            We build brands that <span className="text-[#F5C518]">refuse to be ignored.</span>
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
            Started in a shared studio in 2011 by two friends with a laptop and a stubborn belief that great marketing should <span className="text-[#F5C518]">feel like great culture.</span>
          </p>
          <p className="mt-8 text-white/70 text-lg leading-relaxed max-w-3xl">
            Fourteen years later, we're a 40-person team of strategists, designers, film-makers and engineers — spread across two cities and nine time zones — with the same stubborn belief. We build brands that people talk about, campaigns that people forward, and products that people love enough to tell their friends.
          </p>
          <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-3xl">
            We're proudly independent, deliberately small and unreasonably obsessed with craft.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function StatsBlock() {
  return (
    <section className="py-16 border-y border-white/10">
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
        <div className="eyebrow">What we stand for</div>
        <h2 className="heading-lg mt-4 max-w-3xl">Four beliefs, printed on every wall.</h2>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-4">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.06}>
            <div className="rounded-3xl border border-white/10 p-8 h-full hover:border-[#F5C518]/40 transition-colors">
              <div className="heading-md">{v.title}</div>
              <p className="text-white/70 mt-4 leading-relaxed max-w-lg">{v.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="section pt-0">
      <Reveal className="mb-12">
        <div className="eyebrow">The people</div>
        <h2 className="heading-lg mt-4 max-w-3xl">A small studio of stubborn talent.</h2>
      </Reveal>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {TEAM.map((m, i) => (
          <Reveal key={m.name} delay={i * 0.04}>
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
                <img
                  src={m.img}
                  alt={m.name}
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="mt-3">
                <div className="font-medium">{m.name}</div>
                <div className="text-white/50 text-sm">{m.role}</div>
              </div>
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
        <div className="rounded-[32px] border border-white/10 p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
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
      <Team />
      <IndustriesBlock />
      <CTA />
    </PageShell>
  );
}
