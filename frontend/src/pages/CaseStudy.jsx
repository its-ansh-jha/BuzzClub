import React from "react";
import ClientLogo from "../components/ClientLogo";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import NotFound from "./NotFound";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { WORK, WORK_DETAILS } from "../mock/mock";
import { industryForWork } from "../seo/industryData";

function Hero({ project, detail }) {
  return (
    <section className="section pb-10">
      <Reveal>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-[#ffc83d] transition-colors"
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
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
          {detail.summary}
        </p>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="relative aspect-square w-full max-w-md mx-auto rounded-[32px] overflow-hidden bg-white mt-14">
          <ClientLogo
            src={project.image}
            alt={project.client}
            className="absolute inset-0 w-full h-full object-contain p-3"
          />
        </div>
      </Reveal>
    </section>
  );
}

// A case study links only to work it actually describes. Keep the existing service labels.
const SERVICE_CHIP_LINKS = {
  "Video editing": "/services/video-reel-production",
  "Reels": "/services/video-reel-production",
  "Motion graphics": "/services/video-reel-production",
  "Social media": "/services/social-media-management",
  "Branding": "/services/branding-design",
};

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
            {detail.services.map((s, i) => {
              const route = SERVICE_CHIP_LINKS[s];
              const linkedEarlier = detail.services.slice(0, i).some(name => SERVICE_CHIP_LINKS[name] === route);
              return route && !linkedEarlier ? (
                <Link key={s} to={route} className="chip underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{s}</Link>
              ) : <span key={s} className="chip">{s}</span>;
            })}
          </div>
          <Link to="/services" className="studio-text-link mt-4 inline-flex">Explore all marketing services <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="eyebrow">Headline result</div>
          <div className="font-display text-2xl mt-3 text-[#ffc83d]">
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
            <p className="md:col-span-8 text-white/75 text-lg leading-relaxed">
              {b.text}
            </p>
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
        <h2 className="heading-lg mt-6 max-w-3xl">
          The numbers that mattered.
        </h2>
      </Reveal>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
        {detail.results.map((r, i) => (
          <Reveal key={r.label} delay={i * 0.06}>
            <div className="rounded-3xl border border-[#242842] bg-[#0b0e19] p-8 h-full">
              <div className="font-display text-4xl md:text-5xl text-[#ffc83d]">
                {r.value}
              </div>
              <div className="text-white/60 mt-3 text-sm leading-relaxed">
                {r.label}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function NextProject({ current }) {
  const index = WORK.findIndex((w) => w.slug === current.slug);
  const next = WORK[(index + 1) % WORK.length];
  return (
    <section className="section pt-0">
      <Reveal>
        <Link
          to={`/work/${next.slug}`}
          className="group block rounded-[32px] overflow-hidden relative aspect-[16/9] md:aspect-[16/6]"
        >
          <ClientLogo
            src={next.image}
            alt={next.client}
            className="absolute inset-0 w-full h-full object-contain bg-white p-8 transition-transform [transition-duration:800ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="absolute inset-x-8 bottom-8 flex items-end justify-between gap-6">
            <div>
              <div className="eyebrow">Next project</div>
              <div className="font-display text-2xl md:text-4xl mt-3 max-w-2xl">
                {next.title}
              </div>
              <div className="text-white/60 mt-2">{next.client}</div>
            </div>
            <div className="shrink-0 w-14 h-14 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#ffc83d] group-hover:border-[#ffc83d] group-hover:text-white transition-all">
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

  if (!project || !detail) return <NotFound />;

  return (
    <PageShell>
      <Hero project={project} detail={detail} />
      <Meta detail={detail} />
      <Narrative detail={detail} />
      <Results detail={detail} />
      {industryForWork(slug) && <section className="section pt-0"><Reveal><Link className="studio-text-link" to={"/industries/"+industryForWork(slug).slug}>Explore {industryForWork(slug).name.toLowerCase()} <ArrowUpRight size={16} aria-hidden="true"/></Link></Reveal></section>}
      <NextProject current={project} />
    </PageShell>
  );
}
