import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { WORK } from "../mock/mock";

const CATEGORIES = ["All", "Brand", "Web", "Video", "Social", "Campaign"];

function Header() {
  return (
    <section className="section pb-6">
      <Reveal>
        <div className="eyebrow">Selected work</div>
        <h1 className="heading-xl mt-6">
          Real work. <span className="text-[#ffc83d]">Real partners.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
          A selection of the education, hospitality and heritage brands we have supported through content, campaigns and digital growth.
        </p>
      </Reveal>
    </section>
  );
}

function Grid() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All"
      ? WORK
      : WORK.filter((w) => w.category.toLowerCase().includes(active.toLowerCase()));

  return (
    <section className="section pt-4">
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-2 rounded-full text-sm border transition-colors ${
              active === c
                ? "bg-[#ffc83d] text-white border-[#ffc83d]"
                : "border-[#242842] text-white/70 hover:border-white/40"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((w, i) => (
          <Reveal key={w.id} delay={(i % 2) * 0.06}>
            <Link to={`/work/${w.slug}`} className="group block">
              <div
                className={`relative overflow-hidden rounded-3xl ${
                  i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={w.image}
                  alt={w.client}
                  className={`absolute inset-0 w-full h-full object-contain bg-white p-10 transition-transform [transition-duration:800ms] ease-out ${w.slug === "swadhh-restaurant" ? "scale-[0.82] [clip-path:circle(48%_at_50%_50%)]" : ""}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute top-5 left-5 flex gap-2">
                  <span className="chip bg-black/40">{w.year}</span>
                  <span className="chip bg-black/40">{w.category}</span>
                </div>

                <div className="absolute top-5 right-5">
                  <div
                    className="px-4 py-2 rounded-full font-display text-sm"
                    style={{
                      background: "rgba(0,0,0,0.55)",
                      color: w.color,
                      border: `1px solid ${w.color}55`,
                    }}
                  >
                    {w.metric} {w.metricLabel}
                  </div>
                </div>

                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-white/60 text-sm">{w.client}</div>
                    <div className="font-display text-2xl md:text-3xl mt-1 max-w-[80%]">{w.title}</div>
                  </div>
                  <div className="shrink-0 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-[#ffc83d] group-hover:border-[#ffc83d] group-hover:text-white transition-all">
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

function CTA() {
  return (
    <section className="section pt-0">
      <Reveal>
        <div className="rounded-[32px] border border-[#242842] p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="eyebrow">Next chapter</div>
            <div className="heading-lg mt-4 max-w-xl">Yours could be here next.</div>
          </div>
          <Link to="/contact" className="btn-primary">
            Start a project <ArrowUpRight size={16} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function Work() {
  return (
    <PageShell>
      <Header />
      <Grid />
      <CTA />
    </PageShell>
  );
}
