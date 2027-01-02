import { useEffect, useRef, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const btnRef = useRef(null);

  useEffect(() => {
    const sentinel = document.getElementById("scroll-top-sentinel");
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const handleFocusOut = (e) => {
    if (!visible && !e.relatedTarget) {
      document.getElementById("top")?.focus?.();
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={scrollToTop}
      onBlur={handleFocusOut}
      aria-label="Back to top"
      title="Back to top"
      className={`glass-pill glass-pill-hover fixed right-5 bottom-5 z-[9990] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent active:scale-95 md:right-8 md:bottom-8 md:h-12 md:w-12 ${
        visible
          ? "visible translate-y-0 opacity-100"
          : "invisible pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
