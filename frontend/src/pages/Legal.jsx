import React, { useEffect } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageShell from "../components/PageShell";
import Reveal from "../components/Reveal";
import { LEGAL, CONTACT } from "../mock/mock";

export default function Legal({ doc }) {
  const { hash } = useLocation();
  useEffect(() => {
    if (doc === "privacy-policy" && hash === "#privacy-rights") {
      document.getElementById("privacy-rights")?.focus();
    }
  }, [doc, hash]);
  const content = LEGAL[doc];
  if (!content) return <Navigate to="/" replace />;
  const isPrivacy = doc === "privacy-policy";
  const documentEmail = isPrivacy ? CONTACT.emailHelp : CONTACT.emailGeneral;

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
                href={`mailto:${documentEmail}`}
                className="inline-flex items-center gap-2 mt-3 text-[#ffc83d] hover-underline text-sm"
              >
                {documentEmail} <ArrowUpRight size={14} />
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

            {isPrivacy && <section id="privacy-rights" tabIndex={-1} className="mb-8 scroll-mt-28">
              <h2 className="heading-md">Privacy requests and complaints</h2>
              <div data-privacy-language>
                <div data-privacy-copy="en"><p className="mt-5 text-white/70">Email <a className="underline" href="mailto:help@buzzclub.in?subject=Privacy%20request">help@buzzclub.in</a> to withdraw consent, request access, correction, completion, updating or erasure, nominate someone to act in the circumstances set out by law, or raise a grievance. Include the email used to contact us and describe your request. We may ask for information to verify your identity. We aim to respond to grievances within 30 days.</p>
                <p className="mt-3 text-white/70">If our grievance process does not resolve your concern, you may complain to the Data Protection Board of India when its complaint process is available. See <a className="underline" href="https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa">MeitY’s official notices</a> for updates.</p></div>
                <div data-privacy-copy="hi" lang="hi" hidden><p className="mt-5 text-white/70">सहमति वापस लेने, डेटा देखने, सुधारने, पूरा करने, अपडेट करने या मिटाने, किसी को नामित करने या शिकायत के लिए <a className="underline" href="mailto:help@buzzclub.in?subject=Privacy%20request">help@buzzclub.in</a> पर लिखें। संपर्क में इस्तेमाल किया गया ईमेल और अनुरोध बताएं। हम पहचान की पुष्टि कर सकते हैं। शिकायत का जवाब देने का हमारा लक्ष्य 30 दिन है। समाधान न मिलने पर, शिकायत प्रक्रिया उपलब्ध होने पर भारतीय डेटा संरक्षण बोर्ड से संपर्क करें।</p></div>
                <button type="button" className="site-privacy-link" data-privacy-language-toggle>View in Hindi</button>
              </div>
            </section>}
            <Reveal>
              <div className="flex flex-wrap gap-4 text-sm">
                <Link to="/privacy-policy" className="text-white/60 hover:text-[#ffc83d] transition-colors">
                  Privacy Policy
                </Link>
                <span className="text-white/20">·</span>
                <Link to="/terms" className="text-white/60 hover:text-[#ffc83d] transition-colors">
                  Terms & Conditions
                </Link>
                <span className="text-white/20">·</span>
                <Link to="/contact" className="text-white/60 hover:text-[#ffc83d] transition-colors">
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
