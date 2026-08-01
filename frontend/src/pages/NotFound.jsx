import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { NAV_LINKS } from "../mock/mock";

export default function NotFound() {
  return (
    <PageShell>
      <section className="section min-h-[70vh] flex flex-col justify-center">
        <Reveal>
          <div className="eyebrow">Error 404</div>
          <h1 className="heading-xl mt-6">
            This page went <span className="text-[#8b4dff]">quiet.</span>
          </h1>
          <p className="mt-8 max-w-xl text-white/70 text-lg leading-relaxed">
            The link you followed doesn't exist — or it moved somewhere better. Here's where everything
            else lives.
          </p>

          <div className="flex flex-wrap gap-2 mt-10">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className="px-4 py-2 rounded-full text-sm border border-[#242842] text-white/70 hover:border-[#8b4dff] hover:text-[#8b4dff] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="mt-12">
            <Link to="/" className="btn-primary">
              Back to home <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
