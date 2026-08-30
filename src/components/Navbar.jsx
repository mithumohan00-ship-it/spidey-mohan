import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Navbar({ isLoaded }) {
  const navRef = useRef(null);

  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -24,
        opacity: 0,
        duration: 0.9,
        delay: 0.15,
        ease: "power3.out",
      });
    }, navRef);

    return () => ctx.revert();
  }, [isLoaded]);

  const links = [
    { href: "#about", label: "About" },
    { href: "#work", label: "Work" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  const glass =
    "border border-white/55 bg-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_28px_rgba(17,17,17,0.08)] backdrop-blur-2xl backdrop-saturate-150";

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a
          href="#top"
          className={`${glass} whitespace-nowrap rounded-full px-4 py-2 font-display text-sm font-extrabold tracking-[0.28em] uppercase transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-white/45`}
        >
          Mohan G
        </a>
        <div className={`${glass} flex items-center gap-0.5 rounded-full p-1`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/75 transition-[background-color,color,transform] duration-200 hover:bg-white/50 hover:text-accent md:px-4"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
