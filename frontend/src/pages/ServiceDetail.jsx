import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowLeft, Check, Plus, Minus } from "lucide-react";
import LocalSearchQuestions from "../components/LocalSearchQuestions";
import NotFound from "./NotFound";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { SERVICES, SERVICE_DETAILS } from "../mock/mock";

const commercialScope = {
  "social-media-management": {
    heading: "Social Media Marketing & Management in Patna",
    intro: "Buzz Club helps businesses plan and manage Instagram, Facebook and other relevant social channels through content calendars, Reels, creative design and reporting.",
    rows: [
      ["Ongoing social media management", "Agree the platforms, posting frequency, content formats, approval process and responsibilities for responding to customer messages."],
      ["Content production for a campaign", "Define the campaign message, shoot requirements, editing scope and the formats needed for organic posts or paid advertising."],
      ["Measure the right customer actions", "Choose relevant profile visits, enquiries or campaign conversions alongside engagement metrics, and review which content helps people take the next step."]
    ],
    resource: ["/insights/restaurant-social-media-content-calendar", "Restaurant content calendar"],
    extra: ["/work/swadhh-restaurant", "Restaurant campaign work"]
  },
  "performance-marketing": {
    heading: "Performance Marketing & Paid Ads in Patna",
    intro: "For businesses considering Google Ads or Meta Ads in Patna, Buzz Club combines campaign planning, advertising creative, conversion tracking and landing page optimization around the enquiries you want to generate.",
    rows: [
      ["Google Search campaigns", "Identify the searches that match your offer, define the target audience and agree the landing page, conversion action and advertising budget."],
      ["Meta Ads and creative testing", "Plan Facebook and Instagram campaigns with creative variants, audience selection and a useful lead or enquiry path before deciding how to scale."],
      ["Conversion measurement", "Separate media spend from agency work and agree how forms, calls or other meaningful conversions will be measured and reported."]
    ],
    resource: ["/insights/meta-ads-lead-quality-checklist", "Meta Ads lead checklist"],
    extra: ["/insights/digital-marketing-budget-checklist", "Campaign budget guide"]
  },
  "video-reel-production": {
    heading: "Video & Reel Production in Patna",
    intro: "Buzz Club produces brand videos, Instagram Reels, edited social promos and motion graphics. We plan the concept, filming and post-production around the message and publishing formats your business needs.",
    rows: [
      ["Plan a shoot", "Discuss the audience, story, location, participants and shot list before filming, including how footage will be used across channels."],
      ["Edit and repurpose", "Agree the deliverables, required aspect ratios, captions or sound, review rounds and final files for existing or newly recorded footage."],
      ["Produce a recurring content series", "Define the topics, batch schedule and reusable formats if your business needs regular Reels or short-form videos rather than a one-off film."]
    ],
    resource: ["/insights/coaching-institute-admissions-marketing", "Admissions marketing guide"],
    extra: ["/work/chartered-commerce", "Educational video work"]
  },
  "branding-design": {
    heading: "Branding & Graphic Design in Patna",
    intro: "Buzz Club brings together brand positioning, logo design, visual identity and graphic design for businesses that need a consistent look across marketing, websites and brand materials.",
    rows: [
      ["New visual identity", "Establish the audience, business positioning, preferred design direction and intended applications before developing a logo and visual system."],
      ["Refresh an existing brand", "Inventory existing brand assets and agree what should stay recognizable, what needs refinement and how new work fits your current identity."],
      ["Campaign and marketing design", "Discuss the practical formats you need, such as social creatives, collateral or packaging, along with revision scope and handoff requirements."]
    ],
    resource: ["/insights/brand-identity-design-handoff-checklist", "Brand identity checklist"],
    extra: ["/work/mithila-heritage", "Hospitality branding work"]
  },
  "seo-content-marketing": {
    heading: "SEO Services in Patna",
    intro: "Buzz Club is an SEO company in Patna offering technical SEO, local search, keyword research and content marketing for businesses that want more relevant organic enquiries.",
    rows: [
      ["Audit an existing site", "An inventory of important URLs, indexing status, existing query visibility, broken links and priority fixes. Preserve useful pages before changing them."],
      ["Build a search plan", "Match actual customer searches to the right service pages, improve their content and link related pages so visitors can find what they need."],
      ["Implement and measure", "Agree the technical changes, editorial scope and legitimate authority opportunities. Review impressions, clicks and relevant enquiries against the starting baseline."]
    ],
    resource: ["/insights/seo-audit-checklist", "See our SEO audit checklist"],
    extra: ["/insights/seo-vs-google-ads", "Compare SEO and paid search"]
  },
  "website-landing-pages": {
    heading: "Website Design & Development in Patna",
    intro: "Looking for a website development company in Patna? Buzz Club combines web design, responsive development, search-ready content and clear enquiry paths for business websites and campaign landing pages.",
    rows: [
      ["New business website", "Agree the site structure, service pages, brand direction, real photographs, contact options and mobile layouts before development."],
      ["Website redesign", "Review current URLs and search visibility, preserve useful content and map any necessary redirects before launching the replacement."],
      ["Campaign landing page", "Create a focused page around one offer, audience and enquiry goal; agree form, call or WhatsApp handling and appropriate measurement."]
    ],
    resource: ["/insights/website-development-project-brief", "Prepare your website development brief"],
    extra: ["/insights/seo-audit-checklist", "Protect search visibility during a redesign"]
  }
};

function BuyerScope({ service }) {
  const scope = commercialScope[service.slug];
  if (!scope) return null;
  return (
    <section className="section pt-0" aria-labelledby="project-scope-title">
      <div className="eyebrow">Planning your project</div>
      <h2 id="project-scope-title" className="heading-md mt-6">Choose the scope that fits your business.</h2>
      <p className="mt-4 max-w-3xl text-white/70 leading-relaxed">These are starting points for discussing a proposal, not fixed packages or guaranteed outcomes. The work and quote depend on your current website, goals and required deliverables.</p>
      <div className="grid md:grid-cols-3 gap-5 mt-8">
        {scope.rows.map(([title, text]) => <article key={title} className="rounded-3xl border border-[#242842] bg-[#0b0e19] p-6"><h3 className="heading-md">{title}</h3><p className="text-white/70 mt-4 leading-relaxed">{text}</p></article>)}
      </div>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
        {[scope.resource, scope.extra].map(([url,label]) => <Link key={url} className="studio-text-link" to={url}>{label} <ArrowUpRight size={16} aria-hidden="true"/></Link>)}
      </div>
    </section>
  );
}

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
        <h1 className="heading-xl mt-6 max-w-4xl">{commercialScope[service.slug]?.heading || service.title}</h1>
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
          {detail.hero}
        </p>
        {commercialScope[service.slug] && <p className="mt-4 max-w-2xl text-white/70 leading-relaxed">{commercialScope[service.slug].intro}</p>}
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
      <BuyerScope service={service} />
      <Process detail={detail} />
      <ServiceFaq detail={detail} />
      <LocalSearchQuestions service={service} />
      <OtherServices current={service} />
      <CTA service={service} />
    </PageShell>
  );
}
