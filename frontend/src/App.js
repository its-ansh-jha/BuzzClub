import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Work from "./pages/Work";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

function Chrome() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  // Home has its own header, footer and theme — skip global chrome there
  if (isHome) return null;
  return (
    <>
      <Navbar />
    </>
  );
}

function ChromeFooter() {
  const { pathname } = useLocation();
  if (pathname === "/") return null;
  return <Footer />;
}

function App() {
  return (
    <div className="App">
      <CustomCursor />
      <BrowserRouter>
        <ScrollToTop />
        <Chrome />
        <AnimatedRoutes />
        <ChromeFooter />
      </BrowserRouter>
    </div>
  );
}

export default App;
