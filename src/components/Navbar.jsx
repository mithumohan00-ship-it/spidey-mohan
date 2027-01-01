import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Navbar({ isLoaded }) {
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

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

  const glass =
    "border border-white/55 bg-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_28px_rgba(17,17,17,0.08)] backdrop-blur-2xl backdrop-saturate-150";

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-[9999]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        {/* Logo (stays above mobile drawer) */}
        <a
          href="#top"
          className={`${glass} relative z-[1000] whitespace-nowrap rounded-full px-4 py-2 font-display text-sm font-extrabold tracking-[0.28em] uppercase transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-white/45`}
        >
          Mohan G
        </a>

        {/* Desktop Menu Links (Hidden on Mobile) */}
        <div className={`${glass} hidden md:flex items-center gap-0.5 rounded-full p-1`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/75 transition-[background-color,color,transform] duration-200 hover:bg-white/50 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Hamburger Button (stays above mobile drawer) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          className={`${glass} relative z-[1000] flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 active:scale-95 md:hidden cursor-pointer`}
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

      {/* Mobile Menu Overlay / Drawer (Heavily blurred glass backdrop centered) */}
      <div
        className={`fixed inset-0 z-[999] flex flex-col justify-center items-center bg-[#f3f1ee]/80 backdrop-blur-3xl transition-all duration-500 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none -translate-y-full"
        }`}
      >
        {/* Faint Spiderweb watermark background */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-ink/[0.03]">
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
              className={`${glass} w-full max-w-[280px] text-center rounded-full py-4 font-serif text-2xl italic uppercase tracking-wider text-ink hover:text-accent hover:bg-white/45 transition-all duration-300 active:scale-95 ${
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
