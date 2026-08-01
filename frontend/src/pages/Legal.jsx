import React from "react";
import { Link, Navigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { LEGAL, CONTACT } from "../mock/mock";

export default function Legal({ doc }) {
  const content = LEGAL[doc];
  if (!content) return <Navigate to="/" replace />;

  return (
    <PageShell>
      <section className="section pb-8">
        <Reveal>
          <div className="eyebrow">Legal</div>
          <h1 className="heading-lg mt-6">{content.title}</h1>
          <div className="text-white/40 text-sm mt-6">{content.updated}</div>
          <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">{content.intro}</p>
        </Reveal>
      </section>

      <section className="section pt-0">
        <div className="grid md:grid-cols-12 gap-10">
          <Reveal className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <div className="eyebrow mb-5">On this page</div>
              <div className="flex flex-col gap-2">
                {content.sections.map((s, i) => (
                  <div key={s.heading} className="text-white/60 text-sm">
                    <span className="text-white/30 mr-2">{String(i + 1).padStart(2, "0")}</span>
                    {s.heading}
                  </div>
                ))}
              </div>
              <div className="divider my-8" />
              <div className="text-white/50 text-sm leading-relaxed">
                Questions about this document?
              </div>
              <a
                href={`mailto:${CONTACT.emailGeneral}`}
                className="inline-flex items-center gap-2 mt-3 text-[#8b4dff] hover-underline text-sm"
              >
                {CONTACT.emailGeneral} <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>

          <div className="md:col-span-8">
            {content.sections.map((s, i) => (
              <Reveal key={s.heading} delay={0.03}>
                <div className="border-b border-[#242842] pb-8 mb-8">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-white/25">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="heading-md">{s.heading}</h2>
                  </div>
                  <p className="text-white/70 leading-relaxed mt-5">{s.body}</p>
                </div>
              </Reveal>
            ))}

            <Reveal>
              <div className="flex flex-wrap gap-4 text-sm">
                <Link to="/privacy-policy" className="text-white/60 hover:text-[#8b4dff] transition-colors">
                  Privacy Policy
                </Link>
                <span className="text-white/20">·</span>
                <Link to="/terms" className="text-white/60 hover:text-[#8b4dff] transition-colors">
                  Terms & Conditions
                </Link>
                <span className="text-white/20">·</span>
                <Link to="/contact" className="text-white/60 hover:text-[#8b4dff] transition-colors">
                  Contact us
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
