import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import LocalSearchQuestions from "../components/LocalSearchQuestions";
import PageShell from "../components/PageShell";
import { SERVICES, FAQS } from "../mock/mock";
import { Rise, SectionLabel, StudioCTA } from "../components/StudioElements";
export default function Services() {
  return (
    <PageShell>
      <section className="section">
        <Rise>
          <SectionLabel number="CAPABILITIES">
            One team. The whole picture.
          </SectionLabel>
          <h1 className="heading-xl mt-6">
            FROM FIRST IDEA.
            <br />
            <span className="text-[#ffc83d]">TO BIG IMPACT.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-white/70 text-lg leading-relaxed">
            Six disciplines, working together. Strategy, identity, content and
            digital experiences that bring your brand’s next chapter to life.
          </p>
        </Rise>
      </section>
      <section className="studio-container studio-service-panels">
        {SERVICES.map((service) => (
          <Rise className="studio-service-panel" key={service.id}>
            <span>{service.id}</span>
            <div>
              <h2>{service.title}</h2>
              <Link
                className="studio-text-link"
                to={`/services/${service.slug}`}
              >
                Explore {service.title.toLowerCase()} <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div>
              <p>{service.description}</p>
              <ul>
                {service.bullets.map((bullet) => (
                  <li key={bullet}>
                    <Check size={15} aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </Rise>
        ))}
      </section>
      <section className="studio-container studio-service-faq">
        <SectionLabel number="FAQ">A few things worth knowing</SectionLabel>
        <h2 className="heading-lg">Before we get started.</h2>
        {FAQS.map((faq) => (
          <details key={faq.q}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>
      <LocalSearchQuestions />
      <section className="studio-container py-10"><h2 className="heading-md">Marketing for different industries</h2><p className="text-white/70 mt-4 max-w-3xl">Explore how these capabilities can work together for education, restaurant and hospitality brands.</p><Link to="/industries" className="studio-text-link mt-5">Explore industry marketing <ArrowUpRight size={16} aria-hidden="true"/></Link></section>
      <StudioCTA />
    </PageShell>
  );
}
