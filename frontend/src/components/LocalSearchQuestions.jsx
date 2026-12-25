import React from "react";
import { Link } from "react-router-dom";
import { SectionLabel } from "./StudioElements";
import { INSIGHTS } from "../seo/insightData";
import { AGENCY_QUESTIONS, getLocalServiceFAQs } from "../seo/localQuestions";

export default function LocalSearchQuestions({service}) {
 const questions=service?getLocalServiceFAQs(service.slug):AGENCY_QUESTIONS;
 if(!questions.length) return null;
 const resources=service?INSIGHTS.filter(i=>i.service===service.slug||(service.slug==="performance-marketing"&&i.slug==="digital-marketing-budget-checklist")||(service.slug==="video-reel-production"&&i.slug==="restaurant-social-media-content-calendar")):INSIGHTS;
 return <section className="studio-container studio-service-faq" id={service?"local-service-questions":"patna-marketing-guide"} aria-labelledby={service?"local-service-title":"patna-marketing-title"}>
    <SectionLabel number="GUIDE">Local knowledge. Practical decisions.</SectionLabel>
    <h2 className="heading-lg" id={service?"local-service-title":"patna-marketing-title"}>{service?service.title+" in Patna":"Choosing a digital marketing agency in Patna."}</h2>
    {questions.map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
    <div className="mt-8 max-w-3xl"><h3 className="heading-md">Related resources</h3><ul className="mt-3 space-y-2">{resources.map(i=><li key={i.slug}><Link className="studio-text-link" to={"/insights/"+i.slug}>{i.title}</Link><p className="text-white/70 mt-2 mb-4">{i.short}</p></li>)}<li><Link className="studio-text-link" to="/insights">All Buzz Club marketing insights</Link></li></ul></div>
    <p className="mt-8 max-w-2xl text-white/70 leading-relaxed">Explore our <Link className="studio-text-link" to="/services">digital marketing services</Link> or <Link className="studio-text-link" to="/contact">discuss your project with Buzz Club</Link>.</p>
 </section>;
}
