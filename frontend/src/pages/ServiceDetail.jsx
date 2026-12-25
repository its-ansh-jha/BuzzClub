import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowLeft, Check, Plus, Minus } from "lucide-react";
import LocalSearchQuestions from "../components/LocalSearchQuestions";
import NotFound from "./NotFound";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { SERVICES, SERVICE_DETAILS } from "../mock/mock";
import { INSIGHTS } from "../seo/insightData";

function Hero({ service, detail }) {
  return (
    <section className="section pb-10">
      <Reveal>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-[#ffc83d] transition-colors"
        >
          <ArrowLeft size={14} /> All services
        </Link>
        <div className="eyebrow mt-8">Service {service.id}</div>
        <h1 className="heading-xl mt-6 max-w-4xl">{service.title}</h1>
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
          {detail.hero}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/contact" className="btn-primary">
            Enquire about this <ArrowUpRight size={16} />
          </Link>
          <Link to="/work" className="btn-ghost">
            See related work
          </Link>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="studio-service-banner">
          <span className="studio-service-banner-index" aria-hidden="true">
            {service.id}
          </span>
          <div className="studio-service-banner-orbit" aria-hidden="true" />
          <div className="studio-service-banner-copy">
            <span>BUZZ CLUB / {service.title}</span>
            <p>{service.tagline}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Overview({ detail }) {
  return (
    <section className="section pt-0">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-4">
          <div className="eyebrow">Overview</div>
          <h2 className="heading-md mt-6">What this actually involves.</h2>
        </Reveal>
        <div className="md:col-span-8">
          {detail.overview.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className="text-white/70 text-lg leading-relaxed mb-6">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Deliverables({ detail }) {
  return (
    <section className="section pt-0">
      <Reveal>
        <div className="eyebrow">What you get</div>
        <h2 className="heading-lg mt-6 max-w-3xl">
          Deliverables, spelled out.
        </h2>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-5 mt-12">
        {detail.deliverables.map((d, i) => (
          <Reveal key={d.title} delay={(i % 2) * 0.06}>
            <div className="rounded-3xl border border-[#242842] bg-[#0b0e19] p-8 h-full card-glow">
              <div className="w-10 h-10 rounded-full bg-[#ffc83d]/15 flex items-center justify-center">
                <Check size={16} className="text-[#ffc83d]" />
              </div>
              <div className="heading-md mt-6">{d.title}</div>
              <p className="text-white/70 mt-4 leading-relaxed">{d.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Process({ detail }) {
  return (
    <section className="section pt-0">
      <Reveal>
        <div className="eyebrow">How it runs</div>
        <h2 className="heading-lg mt-6 max-w-3xl">
          A process you can plan around.
        </h2>
      </Reveal>
      <div className="border-t border-[#242842] mt-12">
        {detail.process.map((p, i) => (
          <Reveal key={p.step} delay={i * 0.05}>
            <div className="grid md:grid-cols-12 gap-6 py-8 border-b border-[#242842] group">
              <div className="md:col-span-2 font-display text-3xl text-white/30 group-hover:text-[#ffc83d] transition-colors">
                {p.step}
              </div>
              <div className="md:col-span-4 heading-md">{p.title}</div>
              <p className="md:col-span-6 text-white/70 leading-relaxed">
                {p.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ServiceFaq({ detail }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="section pt-0">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-4">
          <div className="eyebrow">Questions</div>
          <h2 className="heading-lg mt-6">Before you ask.</h2>
        </Reveal>
        <div className="md:col-span-8">
          {detail.faqs.map((f, i) => {
            const active = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <button
                  onClick={() => setOpen(active ? -1 : i)}
                  aria-expanded={active}
                  aria-controls={`service-faq-answer-${i}`}
                  className="w-full text-left border-b border-[#242842] py-6 group"
                >
                  <div className="flex items-center justify-between gap-6">
                    <div className="heading-md group-hover:text-[#ffc83d] transition-colors">
                      {f.q}
                    </div>
                    <div className="shrink-0 w-10 h-10 rounded-full border border-[#242842] flex items-center justify-center">
                      {active ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </div>
                  <div
                    id={`service-faq-answer-${i}`}
                    aria-hidden={!active}
                    className={`overflow-hidden transition-all duration-500 ${active ? "max-h-48 mt-4" : "max-h-0"}`}
                  >
                    <p className="text-white/70 leading-relaxed max-w-2xl">
                      {f.a}
                    </p>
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

const responsiveServiceImage = (url, width) => url.startsWith("https://images.unsplash.com/") ? `${url}?fit=max&w=${width}&q=80&fm=webp` : url;

function OtherServices({ current }) {
  const relations = {
    "social-media-management": ["video-reel-production", "performance-marketing", "branding-design"],
    "performance-marketing": ["website-landing-pages", "social-media-management", "video-reel-production"],
    "video-reel-production": ["social-media-management", "branding-design", "performance-marketing"],
    "branding-design": ["video-reel-production", "social-media-management", "website-landing-pages"],
    "website-landing-pages": ["seo-content-marketing", "performance-marketing", "branding-design"],
    "seo-content-marketing": ["website-landing-pages", "performance-marketing", "social-media-management"],
  };
  const others = (relations[current.slug] || []).map(slug => SERVICES.find(s=>s.slug===slug)).filter(Boolean);
  return (
    <section className="section pt-0">
      <Reveal>
        <div className="eyebrow">Keep exploring</div>
        <h2 className="heading-lg mt-6">Other things we do.</h2>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-5 mt-12">
        {others.map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.06}>
            <Link
              to={`/services/${s.slug}`}
              className="group block rounded-3xl border border-[#242842] overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={responsiveServiceImage(s.image, 768)}
                  srcSet={s.image.startsWith("https://images.unsplash.com/") ? [480,768,1024].map(w=>responsiveServiceImage(s.image,w)+" "+w+"w").join(", ") : undefined}
                  sizes="(min-width: 768px) 33vw, 90vw"
                  alt={s.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform [transition-duration:800ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <div className="p-6">
                <div className="text-white/40 font-display">{s.id}</div>
                <div className="heading-md mt-2 group-hover:text-[#ffc83d] transition-colors">
                  {s.title}
                </div>
                <div className="text-white/60 mt-3 text-sm">{s.tagline}</div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function RelatedGuides({ service }) {
  const guides = INSIGHTS.filter(g=>g.service===service.slug || (service.slug==="video-reel-production" && g.slug==="restaurant-social-media-content-calendar"));
  return guides.length>0 && <section className="section pt-0"><Reveal><h2 className="heading-md">Practical guides for your project</h2><ul className="mt-6 space-y-4 max-w-3xl">{guides.map(g=><li key={g.slug}><Link className="studio-text-link" to={"/insights/"+g.slug}>{g.title} <ArrowUpRight size={16} aria-hidden="true"/></Link><p className="mt-2 text-white/70">{g.short}</p></li>)}</ul></Reveal></section>;
}

function CTA({ service }) {
  return (
    <section className="section pt-0">
      <Reveal>
        <div className="rounded-[32px] border border-[#242842] p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 bg-[#0b0e19]">
          <div>
            <div className="eyebrow">Next step</div>
            <div className="heading-lg mt-4 max-w-xl">
              Let's talk about {service.title.toLowerCase()}.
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

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  const detail = SERVICE_DETAILS[slug];

  if (!service || !detail) return <NotFound />;

  return (
    <PageShell>
      <Hero service={service} detail={detail} />
      <Overview detail={detail} />
      <Deliverables detail={detail} />
      <Process detail={detail} />
      <ServiceFaq detail={detail} />
      <LocalSearchQuestions service={service} />
      <RelatedGuides service={service} />
      <OtherServices current={service} />
      <CTA service={service} />
    </PageShell>
  );
}
