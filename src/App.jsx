import { useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Work from "./components/Work.jsx";
import Projects from "./components/Projects.jsx";
import Startups from "./components/Startups.jsx";
import Contact from "./components/Contact.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  const handleComplete = useCallback(() => setIsLoaded(true), []);
  const handleExitComplete = useCallback(() => setShowLoader(false), []);

  useEffect(() => {
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <main className={!isLoaded ? "h-screen overflow-hidden" : ""}>
      <div id="scroll-top-sentinel" className="pointer-events-none h-0 w-0" aria-hidden="true" />
      {showLoader && (
        <Loader
          onComplete={handleComplete}
          onExitComplete={handleExitComplete}
        />
      )}
      <Navbar isLoaded={isLoaded} />
      <Hero isLoaded={isLoaded} />
      <About />
      <Work />
      <Projects />
      <Startups />
      <Contact />
      {isLoaded && <ScrollToTop />}
    </main>
  );
}
