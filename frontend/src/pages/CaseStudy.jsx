import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { WORK, WORK_DETAILS } from "../mock/mock";

function Hero({ project, detail }) {
  return (
    <section className="section pb-10">
      <Reveal>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-[#8b4dff] transition-colors"
        >
          <ArrowLeft size={14} /> All work
        </Link>
        <div className="flex flex-wrap items-center gap-3 mt-8">
          <span className="eyebrow">{project.client}</span>
          <span className="text-white/30">·</span>
          <span className="text-white/50 text-sm">{project.category}</span>
          <span className="text-white/30">·</span>
          <span className="text-white/50 text-sm">{project.year}</span>
        </div>
        <h1 className="heading-xl mt-6 max-w-5xl">{project.title}</h1>
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">{detail.summary}</p>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="relative aspect-[16/8] rounded-[32px] overflow-hidden border border-[#242842] mt-14">
          <img src={project.image} alt={project.client} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </Reveal>
    </section>
  );
}

function Meta({ detail }) {
  return (
    <section className="section pt-0">
      <div className="grid md:grid-cols-3 gap-8 border-y border-[#242842] py-10">
        <Reveal>
          <div className="eyebrow">Engagement</div>
          <div className="font-display text-2xl mt-3">{detail.duration}</div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="eyebrow">Services</div>
          <div className="flex flex-wrap gap-2 mt-3">
            {detail.services.map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="eyebrow">Headline result</div>
          <div className="font-display text-2xl mt-3 text-[#8b4dff]">
            {detail.results[0].value} {detail.results[0].label.toLowerCase()}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Narrative({ detail }) {
  const blocks = [
    { label: "The challenge", text: detail.challenge },
    { label: "Our approach", text: detail.approach },
    { label: "What happened", text: detail.outcome },
  ];
  return (
    <section className="section pt-0">
      {blocks.map((b, i) => (
        <Reveal key={b.label} delay={i * 0.05}>
          <div className="grid md:grid-cols-12 gap-10 py-10 border-b border-[#242842]">
            <div className="md:col-span-4">
              <div className="eyebrow">{b.label}</div>
            </div>
            <p className="md:col-span-8 text-white/75 text-lg leading-relaxed">{b.text}</p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

function Results({ detail }) {
  return (
    <section className="section pt-0">
      <Reveal>
        <div className="eyebrow">Results</div>
        <h2 className="heading-lg mt-6 max-w-3xl">The numbers that mattered.</h2>
      </Reveal>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
        {detail.results.map((r, i) => (
          <Reveal key={r.label} delay={i * 0.06}>
            <div className="rounded-3xl border border-[#242842] bg-[#0b0e19] p-8 h-full">
              <div className="font-display text-4xl md:text-5xl text-[#8b4dff]">{r.value}</div>
              <div className="text-white/60 mt-3 text-sm leading-relaxed">{r.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Gallery({ detail }) {
  return (
    <section className="section pt-0">
      <div className="grid md:grid-cols-12 gap-5">
        {detail.gallery.map((src, i) => (
          <Reveal key={src + i} delay={i * 0.06} className={i === 0 ? "md:col-span-12" : "md:col-span-6"}>
            <div className={`relative overflow-hidden rounded-3xl ${i === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
              <img src={src} alt="" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Quote({ detail }) {
  return (
    <section id="testimonial" className="section pt-0 scroll-mt-28">
      <Reveal>
        <div className="rounded-[32px] border border-[#242842] bg-[#0b0e19] p-10 md:p-16">
          <div className="eyebrow mb-6">What the client said</div>
          <div className="font-display text-2xl md:text-4xl leading-tight max-w-4xl">
            “{detail.quote.text}”
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm">
            <span className="text-white">{detail.quote.name}</span>
            <span className="text-white/30">·</span>
            <span className="text-white/50">{detail.quote.role}</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function NextProject({ current }) {
  const index = WORK.findIndex((w) => w.slug === current.slug);
  const next = WORK[(index + 1) % WORK.length];
  return (
    <section className="section pt-0">
      <Reveal>
        <Link to={`/work/${next.slug}`} className="group block rounded-[32px] overflow-hidden relative aspect-[16/9] md:aspect-[16/6]">
          <img
            src={next.image}
            alt={next.client}
            className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform [transition-duration:800ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="absolute inset-x-8 bottom-8 flex items-end justify-between gap-6">
            <div>
              <div className="eyebrow">Next project</div>
              <div className="font-display text-2xl md:text-4xl mt-3 max-w-2xl">{next.title}</div>
              <div className="text-white/60 mt-2">{next.client}</div>
            </div>
            <div className="shrink-0 w-14 h-14 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#8b4dff] group-hover:border-[#8b4dff] group-hover:text-white transition-all">
              <ArrowRight size={20} />
            </div>
          </div>
        </Link>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="rounded-[32px] border border-[#242842] p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mt-5">
          <div className="heading-lg max-w-xl">Want results like these?</div>
          <Link to="/contact" className="btn-primary">
            Start a project <ArrowUpRight size={16} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const project = WORK.find((w) => w.slug === slug);
  const detail = WORK_DETAILS[slug];

  if (!project || !detail) return <Navigate to="/work" replace />;

  return (
    <PageShell>
      <Hero project={project} detail={detail} />
      <Meta detail={detail} />
      <Narrative detail={detail} />
      <Results detail={detail} />
      <Gallery detail={detail} />
      <Quote detail={detail} />
      <NextProject current={project} />
    </PageShell>
  );
}
