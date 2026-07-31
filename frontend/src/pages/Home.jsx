import React from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles, MoveRight, Star } from "lucide-react";
import PageShell from "../components/PageShell";
import OrbitScene from "../components/OrbitScene";
import Globe3D from "../components/Globe3D";
import Marquee from "../components/Marquee";
import TiltCard from "../components/TiltCard";
import Reveal from "../components/Reveal";
import {
  HERO_WORDS,
  MARQUEE_ITEMS,
  SERVICES,
  WORK,
  STATS,
  TESTIMONIALS,
  PROCESS,
  CLIENTS,
  INDUSTRIES,
} from "../mock/mock";

function Hero() {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100vh] md:min-h-[110vh] overflow-hidden">
      {/* soft glows */}
      <div className="blob" style={{ background: "#F5C518", width: 640, height: 640, top: -220, right: -180 }} />
      <div className="blob" style={{ background: "#7B4EFF", width: 520, height: 520, bottom: -180, left: -140, opacity: 0.18 }} />

      {/* 3D scene */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-full max-w-[1100px] max-h-[900px] mx-auto">
          <Globe3D />
        </div>
      </motion.div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 pt-32 md:pt-48 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="pill"
        >
          <span className="dot" /> Independent creative studio · Est. 2011
        </motion.div>

        <h1 className="font-display font-medium mt-8 text-[42px] leading-[1.02] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[120px] xl:leading-[0.95] tracking-tight">
          <span className="block">The marketing partner for</span>
          <span className="block">
            {HERO_WORDS.map((w, i) => (
              <motion.span
                key={w}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
                className={i === 1 ? "text-[#F5C518]" : ""}
              >
                {w}
                {i < HERO_WORDS.length - 1 ? ", " : " "}
              </motion.span>
            ))}
            <span className="font-serif-i text-white/90">brands.</span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-6 md:mt-8 max-w-xl text-white/70 text-base md:text-lg leading-relaxed"
        >
          Buzz Club is a creative studio building brands, campaigns and digital products that
          people actually want to talk about. Strategy-led. Motion-obsessed. Growth-driven.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-wrap items-center gap-3 md:gap-4 mt-8 md:mt-10"
        >
          <Link to="/contact" className="btn-primary">
            Start a project <ArrowUpRight size={16} />
          </Link>
          <Link to="/work" className="btn-ghost">
            See selected work <MoveRight size={16} />
          </Link>
        </motion.div>

        <div className="hidden md:block absolute left-6 md:left-10 bottom-10 text-xs tracking-[0.3em] uppercase text-white/40">
          Scroll ↓
        </div>
        <div className="hidden md:flex absolute right-6 md:right-10 bottom-10 items-center gap-3 text-xs text-white/60">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} fill="#F5C518" color="#F5C518" />
            ))}
          </div>
          4.9 / 5 across 280+ engagements
        </div>
      </div>
    </section>
  );
}

function ClientsBar() {
  return (
    <section className="py-14 border-y border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center gap-8">
        <div className="text-xs tracking-[0.3em] uppercase text-white/40 shrink-0">Trusted by </div>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
          {CLIENTS.map((c) => (
            <span key={c} className="font-display text-2xl md:text-3xl text-white/50 hover:text-white transition-colors">
              {c}.
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-4">
          <div className="eyebrow">01 — Growth engine</div>
        </Reveal>
        <Reveal className="md:col-span-8" delay={0.1}>
          <p className="heading-md text-white/90">
            Full funnel strategy for brands that want <span className="text-[#F5C518]">measurable ROI</span> — from search visibility to paid campaigns to social storytelling. We turn traffic into revenue you can actually track.
          </p>
          <div className="mt-10 flex flex-col gap-3 max-w-2xl">
            {[
              "SEO & content systems that compound organic growth",
              "Google & Meta ads optimised for conversion and ROAS",
              "Analytics dashboards with clear monthly reporting",
            ].map((line) => (
              <div key={line} className="flex items-start gap-3 text-white/80">
                <div className="w-6 h-6 rounded-full bg-[#F5C518]/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles size={12} className="text-[#F5C518]" />
                </div>
                <span className="text-lg">{line}</span>
              </div>
            ))}
          </div>
          <Link to="/contact" className="btn-primary mt-10">
            Start a project <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function StatsMarquee() {
  const item = (
    <div className="flex items-center gap-6 md:gap-10 pr-6 md:pr-10 font-display text-[clamp(28px,6vw,84px)] leading-none">
      {STATS.map((s) => (
        <React.Fragment key={s.label}>
          <span className="flex items-baseline gap-2">
            <span className="text-[#F5C518]">
              {s.number}
              <span className="text-white/90">{s.suffix}</span>
            </span>
            <span className="text-white/40 text-[clamp(11px,1.2vw,15px)] uppercase tracking-[0.24em]">
              {s.label}
            </span>
          </span>
          <span className="w-2 h-2 rounded-full bg-[#F5C518] shrink-0" />
        </React.Fragment>
      ))}
    </div>
  );
  return (
    <section className="py-12 border-y border-white/10 overflow-hidden bg-black">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 mb-6">
        <div className="eyebrow">Results & proof</div>
      </div>
      <div className="marquee-track">
        {item}
        {item}
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="relative">
      <div className="section pt-0 pb-6">
        <Reveal className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="eyebrow">02 — What we offer</div>
            <h2 className="heading-lg mt-4 max-w-2xl">
              Six disciplines. <span className="text-outline-yellow">Scroll to explore.</span>
            </h2>
          </div>
          <Link to="/services" className="btn-ghost">
            All services <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>

      {/* Sticky-scroll services — the visual pins while each card scrolls in */}
      <div className="relative">
        {SERVICES.map((s, i) => (
          <div
            key={s.id}
            className="sticky top-0 min-h-screen flex items-center px-6 md:px-10 py-16"
            style={{ zIndex: i + 1 }}
          >
            <div className="max-w-[1440px] mx-auto w-full grid md:grid-cols-12 gap-8 md:gap-16 items-center">
              <div className="md:col-span-6 order-2 md:order-1">
                <div className="text-[#F5C518] font-display text-sm tracking-[0.3em]">
                  {s.id} / {String(SERVICES.length).padStart(2, "0")}
                </div>
                <div className="text-xs uppercase tracking-[0.24em] text-white/40 mt-6">
                  {s.title.split(" ")[0]}
                </div>
                <h3 className="heading-lg mt-2">
                  <span className="text-white">{s.title.split(" ").slice(1).join(" ") || s.title}</span>
                </h3>
                <p className="text-white/70 text-lg leading-relaxed mt-6 max-w-xl">
                  {s.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-2 mt-8 max-w-xl">
                  {s.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-2 text-sm text-white/80">
                      <div className="w-5 h-5 rounded-full bg-[#F5C518]/15 flex items-center justify-center shrink-0">
                        <Sparkles size={11} className="text-[#F5C518]" />
                      </div>
                      {b}
                    </div>
                  ))}
                </div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 mt-8 text-[#F5C518] hover-underline"
                >
                  Learn more about {s.title} <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="md:col-span-6 order-1 md:order-2">
                <div className="relative aspect-[4/5] md:aspect-[5/6] rounded-[32px] overflow-hidden border border-white/10">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />
                  <div className="absolute top-5 left-5 chip bg-black/50 backdrop-blur">
                    {s.title}
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <div className="font-display text-2xl md:text-3xl max-w-[60%]">{s.tagline}</div>
                    <div className="w-14 h-14 rounded-full bg-[#F5C518] text-black flex items-center justify-center">
                      <ArrowUpRight size={22} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function MarqueeStrip() {
  return (
    <section className="py-6 border-y border-white/10 bg-[#F5C518]/[0.02]">
      <Marquee items={MARQUEE_ITEMS} size="md" accent />
    </section>
  );
}

function WorkPreview() {
  return (
    <section className="section">
      <Reveal className="flex items-end justify-between mb-14 flex-wrap gap-6">
        <div>
          <div className="eyebrow">03 — Selected work</div>
          <h2 className="heading-lg mt-4 max-w-2xl">Work we're a little too proud of.</h2>
        </div>
        <Link to="/work" className="btn-ghost">
          Full case studies <ArrowUpRight size={16} />
        </Link>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {WORK.slice(0, 4).map((w, i) => (
          <Reveal key={w.id} delay={i * 0.06}>
            <Link to="/work" className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <img
                  src={w.image}
                  alt={w.client}
                  className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1.2s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-5 left-5 flex gap-2">
                  <span className="chip bg-black/40">{w.year}</span>
                  <span className="chip bg-black/40">{w.category}</span>
                </div>
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-white/60 text-sm">{w.client}</div>
                    <div className="font-display text-2xl md:text-3xl mt-1">{w.title}</div>
                  </div>
                  <div className="shrink-0 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#F5C518] group-hover:border-[#F5C518] group-hover:text-black transition-all">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const stepImages = [
    "https://images.unsplash.com/photo-1553877522-43269d4ea984",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    "https://images.unsplash.com/photo-1552664730-d307ca884978",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  ];
  return (
    <section className="section pt-0">
      <Reveal className="mb-14">
        <div className="eyebrow">04 — How we work</div>
        <h2 className="heading-lg mt-4 max-w-3xl">
          A repeatable process for <span className="text-[#F5C518]">unrepeatable</span> work.
        </h2>
      </Reveal>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PROCESS.map((p, i) => (
          <Reveal key={p.step} delay={(i % 3) * 0.06}>
            <div className="group relative rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden h-full hover:border-[#F5C518]/40 transition-colors">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={stepImages[i]}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-[1.2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
                <div className="absolute top-5 left-5 font-display text-6xl text-white/90 drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]">
                  {p.step}
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div className="text-xs uppercase tracking-[0.24em] text-[#F5C518]">Step {p.step}</div>
                </div>
              </div>
              <div className="p-6">
                <div className="heading-md">{p.title}</div>
                <p className="text-white/70 mt-3 leading-relaxed">{p.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section pt-0">
      <Reveal>
        <div className="eyebrow">05 — Kind words</div>
        <h2 className="heading-lg mt-4 max-w-3xl">
          The people we work with tend to <span className="text-outline-yellow">stick around.</span>
        </h2>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-5 mt-14">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.08}>
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 h-full flex flex-col">
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="#F5C518" color="#F5C518" />
                ))}
              </div>
              <p className="text-white/90 text-[17px] leading-relaxed flex-1">“{t.quote}”</p>
              <div className="flex items-center gap-3 mt-8">
                <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-white/50">{t.role}</div>
                </div>
              </div>
            </div>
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
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-[#111] to-[#0A0A0A] px-8 md:px-16 py-20 md:py-28">
          <div className="blob" style={{ background: "#F5C518", width: 520, height: 520, top: -140, right: -120 }} />
          <div className="relative z-10">
            <div className="eyebrow">Let's talk</div>
            <h2 className="heading-xl mt-6 max-w-4xl">
              Got a big idea? <span className="text-[#F5C518]">Let's make it louder.</span>
            </h2>
            <p className="mt-8 max-w-xl text-white/70 text-lg">
              Whether you're a founder in stealth or a Fortune 500 in flux — we should probably meet.
            </p>
            <div className="flex flex-wrap gap-4 mt-10">
              <Link to="/contact" className="btn-primary">
                Start a project <ArrowUpRight size={16} />
              </Link>
              <a href="mailto:hello@buzzclub.studio" className="btn-ghost">
                hello@buzzclub.studio
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Industries() {
  return (
    <section className="section pt-0">
      <Reveal className="mb-12">
        <div className="eyebrow">Industries we serve</div>
        <h2 className="heading-lg mt-4 max-w-3xl">
          Who do we help <span className="text-outline-yellow">scale faster?</span>
        </h2>
      </Reveal>
      <div className="flex flex-wrap gap-3">
        {INDUSTRIES.map((ind, i) => (
          <Reveal key={ind} delay={i * 0.03}>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/12 hover:border-[#F5C518] hover:bg-[#F5C518]/[0.06] transition-colors"
            >
              <span className="text-[15px]">{ind}</span>
              <ArrowUpRight size={14} className="opacity-60 group-hover:opacity-100 group-hover:text-[#F5C518]" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <ClientsBar />
      <About />
      <StatsMarquee />
      <Industries />
      <ServicesPreview />
      <MarqueeStrip />
      <WorkPreview />
      <Process />
      <Testimonials />
      <CTA />
    </PageShell>
  );
}
