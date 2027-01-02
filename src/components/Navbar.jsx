import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Navbar({ isLoaded }) {
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const syncFromStorage = (e) => {
      if (e.key !== "color-scheme") return;
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (!meta) return;
      meta.content = e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
    };
    window.addEventListener("storage", syncFromStorage);
    return () => window.removeEventListener("storage", syncFromStorage);
  }, []);

  const toggleTheme = () => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) return;

    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const currentRendered =
      meta.content === "dark" || (meta.content !== "light" && systemDark) ? "dark" : "light";
    const target = currentRendered === "dark" ? "light" : "dark";
    const systemScheme = systemDark ? "dark" : "light";

    try {
      if (target === systemScheme) {
        localStorage.removeItem("color-scheme");
        meta.content = "light dark";
      } else {
        localStorage.setItem("color-scheme", target);
        meta.content = target;
      }
    } catch {
      meta.content = target;
    }
  };

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -24,
        opacity: 0,
        duration: 0.9,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform,opacity" // removes GSAP inline styles to prevent parent stacking context bugs
      });
    }, navRef);

    return () => ctx.revert();
  }, [isLoaded]);

  const links = [
    { href: "#about", label: "About" },
    { href: "#work", label: "Work" },
    { href: "#projects", label: "Projects" },
    { href: "#startups", label: "Startups" },
    { href: "#contact", label: "Contact" },
  ];

  const glass = "glass-pill";

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-[9999]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        {/* Logo (stays above mobile drawer) */}
        <a
          href="#top"
          className={`${glass} glass-pill-hover relative z-[1000] whitespace-nowrap rounded-full px-4 py-2 font-display text-sm font-extrabold tracking-[0.28em] uppercase text-ink transition-[background-color,transform] duration-200 hover:-translate-y-0.5`}
        >
          Mohan G
        </a>

        {/* Desktop Menu Links + Theme Toggle */}
        <div className="hidden md:flex items-center gap-2">
          <div className={`${glass} flex items-center gap-0.5 rounded-full p-1`}>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/75 transition-[background-color,color,transform] duration-200 hover:bg-ink/5 hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            title="Toggle theme"
            className={`${glass} glass-pill-hover flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink transition-all duration-200 hover:-translate-y-0.5 hover:text-accent active:scale-95`}
          >
            {/* Sun icon shown in dark mode -> switches to light */}
            <svg className="theme-icon-sun h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <circle cx="12" cy="12" r="4" strokeWidth={2} />
              <path strokeLinecap="round" strokeWidth={2} d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
            </svg>
            {/* Moon icon shown in light mode -> switches to dark */}
            <svg className="theme-icon-moon h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
            </svg>
            <span className="theme-icon-sun sr-only">Switch to light theme</span>
            <span className="theme-icon-moon sr-only">Switch to dark theme</span>
          </button>
        </div>

        {/* Mobile Controls: Theme Toggle + Hamburger Button */}
        <div className="relative z-[1000] flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            title="Toggle theme"
            className={`${glass} glass-pill-hover flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink transition-transform duration-200 active:scale-95`}
          >
            <svg className="theme-icon-sun h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <circle cx="12" cy="12" r="4" strokeWidth={2} />
              <path strokeLinecap="round" strokeWidth={2} d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
            </svg>
            <svg className="theme-icon-moon h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
            </svg>
            <span className="theme-icon-sun sr-only">Switch to light theme</span>
            <span className="theme-icon-moon sr-only">Switch to dark theme</span>
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className={`${glass} flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 active:scale-95 cursor-pointer`}
          >
            <div className="relative flex h-4 w-5 flex-col justify-between items-center">
              <span
                className={`block h-0.5 w-5 bg-ink transition-transform duration-300 ${
                  isOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-ink transition-opacity duration-300 ${
                  isOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-ink transition-transform duration-300 ${
                  isOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay / Drawer (Heavily blurred glass backdrop centered) */}
      <div
        className={`fixed inset-0 z-[999] flex flex-col justify-center items-center bg-paper/85 backdrop-blur-3xl transition-all duration-500 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none -translate-y-full"
        }`}
      >
        {/* Faint Spiderweb watermark background */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-ink/[0.04]">
          <div className="w-[80vw] aspect-square">
            <svg viewBox="0 0 100 100" className="w-full h-full stroke-current fill-none" strokeWidth="0.5">
              <path d="M50 0 L50 100 M0 50 L100 50 M15 15 L85 85 M15 85 L85 15" />
              <path d="M50 10 A40 40 0 0 0 90 50 A40 40 0 0 0 50 90 A40 40 0 0 0 10 50 A40 40 0 0 0 50 10" />
              <path d="M50 20 A30 30 0 0 0 80 50 A30 30 0 0 0 50 80 A30 30 0 0 0 20 50 A30 30 0 0 0 50 20" />
              <path d="M50 30 A20 20 0 0 0 70 50 A20 20 0 0 0 50 70 A20 20 0 0 0 30 50 A20 20 0 0 0 50 30" />
              <path d="M50 40 A10 10 0 0 0 60 50 A10 10 0 0 0 50 60 A10 10 0 0 0 40 50 A10 10 0 0 0 50 40" />
            </svg>
          </div>
        </div>

        {/* Stacked Mobile Links styled as Glass Buttons */}
        <div className="flex flex-col items-center gap-5 z-10 w-full px-10">
          {links.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              style={{ transitionDelay: `${idx * 50}ms` }}
              className={`${glass} glass-pill-hover w-full max-w-[280px] text-center rounded-full py-4 font-serif text-2xl italic uppercase tracking-wider text-ink hover:text-accent transition-all duration-300 active:scale-95 ${
                isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
