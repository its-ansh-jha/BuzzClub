import React from "react";
import { Link } from "react-router-dom";
import { CONTACT } from "../mock/mock";

export const privacyNoticeVersion = "2026-12-10";

const notices = {
  enquiry: [
    "Buzz Club uses your name, email, optional company and message to respond to your enquiry.",
    "Buzz Club आपकी पूछताछ का जवाब देने के लिए आपका नाम, ईमेल, वैकल्पिक कंपनी का नाम और संदेश इस्तेमाल करता है।",
  ],
  application: [
    "Buzz Club uses your name, email, optional company, role and message (including any portfolio link you provide) to review and respond to your application.",
    "Buzz Club आपके आवेदन की समीक्षा और जवाब के लिए आपका नाम, ईमेल, वैकल्पिक कंपनी का नाम, पद और संदेश (पोर्टफोलियो लिंक सहित, यदि दिया गया हो) इस्तेमाल करता है।",
  ],
  newsletter: [
    "Buzz Club uses your email to send its newsletter when you choose to subscribe.",
    "सदस्यता लेने पर Buzz Club अपना न्यूज़लेटर भेजने के लिए आपका ईमेल इस्तेमाल करता है।",
  ],
};

export default function PrivacyNotice({ purpose, id }) {
  const [english, hindi] = notices[purpose];
  const subject = purpose === "newsletter" ? "Unsubscribe from Buzz Club newsletter" : "Privacy request";
  const email = `mailto:${CONTACT.emailHelp}?subject=${encodeURIComponent(subject)}`;

  return (
    <div id={id} className="mb-4 text-sm leading-relaxed">
      <div data-privacy-language>
        <div data-privacy-copy="en"><div>{english} Formspree delivers the submission. <a className="underline" href={email}>{purpose === "newsletter" ? "Unsubscribe by email" : "Withdraw consent or make a privacy request"}</a>. <Link className="underline" to="/privacy-policy#privacy-rights">Your rights and complaints</Link>.</div></div>
        <div data-privacy-copy="hi" lang="hi" hidden><div>{hindi} Formspree आपका फ़ॉर्म भेजता है। <a className="underline" href={email}>{purpose === "newsletter" ? "ईमेल से सदस्यता रद्द करें" : "सहमति वापस लें या गोपनीयता अनुरोध भेजें"}</a>। <Link className="underline" to="/privacy-policy#privacy-rights">अधिकार और शिकायत</Link>।</div></div>
        <button type="button" className="site-privacy-link" data-privacy-language-toggle>View in Hindi</button>
      </div>
    </div>
  );
}
