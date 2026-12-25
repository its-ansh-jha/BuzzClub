import React from "react";
import "./App.css";
import "./studio.css";
import "./studio-video.css";
import "./studio-refined.css";
import "./studio-connect.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Seo from "./components/Seo";
import Home from "./pages/StudioHome";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Work from "./pages/Work";
import CaseStudy from "./pages/CaseStudy";
import About from "./pages/About";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";
import { Insights, InsightDetail } from "./pages/Insights";
import { Industries, IndustryDetail } from "./pages/Industries";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  React.useEffect(() => {
    if (hash) {
      // AnimatePresence waits for the outgoing route; the new anchor may mount
      // well after the first frame. Resolve it only once present, with a bounded retry.
      let targetId;
      try { targetId = decodeURIComponent(hash.slice(1)); } catch { return; }
      let frame, attempts = 0;
      const seek = () => {
        const el = document.getElementById(targetId);
        if (el && el.isConnected) {
          const navHeight = document.querySelector(".studio-nav")?.getBoundingClientRect().height || 0;
          const top = window.scrollY + el.getBoundingClientRect().top - navHeight - 20;
          window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
        } else if (++attempts < 150) frame = requestAnimationFrame(seek);
      };
      frame = requestAnimationFrame(seek);
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/:slug" element={<IndustryDetail />} />
        <Route path="/insights/:slug" element={<InsightDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/privacy-policy"
          element={<Legal doc="privacy-policy" />}
        />
        <Route path="/terms" element={<Legal doc="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

// Reused by the browser router and build-time static rendering. Both render the same pages.
export function SiteContent() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="App studio-app">
        <ScrollToTop />
        <Seo />
        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </div>
    </MotionConfig>
  );
}
export default function App() {
  return <BrowserRouter><SiteContent /></BrowserRouter>;
}
