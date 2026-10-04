import React, { useState } from "react";
import PageShell from "../components/PageShell";
import { WORK } from "../mock/mock";
import {
  Rise,
  SectionLabel,
  ProjectCard,
  StudioCTA,
} from "../components/StudioElements";
const categories = ["All", "Brand", "Video", "Social", "Campaign"];
export default function Work() {
  const [active, setActive] = useState("All");
  const projects =
    active === "All"
      ? WORK
      : WORK.filter((project) => project.category.includes(active));
  return (
    <PageShell>
      <div className="studio-work-page">
        <section className="section">
          <Rise>
            <SectionLabel number="THE WORK">
              Built together. Made to matter.
            </SectionLabel>
            <h1 className="heading-xl mt-6">
              REAL BRANDS.
              <br />
              <span className="text-[#ffc83d]">REAL BUZZ.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
              Education, hospitality, heritage. Different worlds, shared
              ambition. Meet the brands we help turn attention into opportunity.
            </p>
          </Rise>
        </section>
        <section className="studio-container">
          <div className="studio-work-toolbar">
          <div className="studio-work-filters" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setActive(category)}
                aria-pressed={active === category}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="studio-work-count" role="status" aria-live="polite">
            {String(projects.length).padStart(2, "0")} {projects.length === 1 ? "COLLABORATION" : "COLLABORATIONS"} / {active.toUpperCase()}
          </p>
          </div>
          <div className="studio-project-grid" aria-label={projects.length + " selected collaborations"}>
            {projects.map((project, i) => (
              <ProjectCard project={project} index={i} key={project.id} />
            ))}
          </div>
        </section>
        <StudioCTA />
      </div>
    </PageShell>
  );
}
