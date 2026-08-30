import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SpiderSvg, SpiderWeb } from "./Decor.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ isLoaded }) {
  const rootRef = useRef(null);
  const photoWrapRef = useRef(null);

  useEffect(() => {
    if (!isLoaded) return;

    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const isMobile = window.matchMedia("(max-width: 768px)").matches;

      gsap.set(".hero-web", { y: -160, opacity: 0, rotate: -8 });
      gsap.set(".hero-line", { clipPath: "inset(100% 0 0 0)" });
      gsap.set(".hero-copy", { y: 28, opacity: 0 });
      gsap.set(".hero-cta", { y: 16, opacity: 0 });
      gsap.set(photoWrapRef.current, { y: 40, opacity: 0, scale: 1.04 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(".hero-web", {
        y: 0,
        opacity: 0.18,
        rotate: 0,
        duration: 1.35,
        stagger: 0.12,
        ease: "elastic.out(0.7, 0.55)",
      })
        .to(".hero-line", { clipPath: "inset(0% 0 0 0)", duration: 1.05, stagger: 0.08 }, 0.18)
        .to(".hero-copy", { y: 0, opacity: 1, duration: 0.85, stagger: 0.08 }, 0.45)
        .to(photoWrapRef.current, { y: 0, opacity: 1, scale: 1, duration: 1.15 }, 0.28)
        .to(".hero-cta", { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.75);

      gsap.to(".hero-web-left", {
        rotate: 4,
        duration: 18,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to(".hero-web-right", {
        rotate: -4,
        duration: 20,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      if (!isMobile && photoWrapRef.current) {
        gsap.to(photoWrapRef.current, {
          y: 18,
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 1.1,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative min-h-[100svh] scroll-mt-20 overflow-hidden bg-paper pt-24"
    >
      <div className="hero-web hero-web-left pointer-events-none absolute -left-16 -top-10 z-0 w-[46vw] max-w-[520px] text-ink mix-blend-multiply">
        <div className="mx-auto h-16 w-px bg-ink/25 md:h-24" />
        <SpiderWeb className="w-full" />
      </div>
      <div className="hero-web hero-web-right pointer-events-none absolute -right-20 -top-8 z-0 w-[40vw] max-w-[460px] text-ink mix-blend-multiply">
        <div className="mx-auto h-12 w-px bg-ink/25 md:h-20" />
        <SpiderWeb className="w-full" flip />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-6rem)] max-w-7xl items-end gap-8 px-5 pb-10 md:grid-cols-[1.05fr_0.95fr] md:px-10 md:pb-14">
        <div className="pb-4 md:pb-10">
          <p className="hero-copy mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-accent">
            <SpiderSvg className="h-4 w-4" />
            Bengaluru · Web Developer
          </p>

          <h1 className="font-display text-[clamp(3.4rem,15vw,7.2rem)] font-extrabold leading-[0.82] tracking-[-0.04em] uppercase">
            <span className="hero-line block">Mohan</span>
            <span className="hero-line block text-accent">Builds</span>
          </h1>

          <p className="hero-copy mt-6 max-w-md font-serif text-xl italic leading-snug text-ink/75 md:text-2xl">
            Responsive interfaces, REST-driven products, and work that holds together under pressure.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="hero-cta inline-flex items-center rounded-full bg-ink px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_10px_24px_rgba(17,17,17,0.18)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(17,17,17,0.22)]"
            >
              View work
            </a>
            <a
              href="#contact"
              className="hero-cta inline-flex items-center rounded-full border border-ink/20 bg-white/60 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] transition-transform duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              Contact
            </a>
          </div>
        </div>

        <div ref={photoWrapRef} className="relative w-full aspect-[3/4] min-h-[460px] md:min-h-[530px] mb-2 md:mb-0">
          {/* Card 1: Professional Portrait */}
          <div className="absolute top-0 left-[2%] w-[46%] -rotate-6 z-20 bg-white p-2 pb-5 rounded-[2px] shadow-[0_10px_30px_rgba(17,17,17,0.12)] transition-all duration-300 hover:scale-105 hover:z-40 hover:shadow-[0_18px_40px_rgba(17,17,17,0.18)] group">
            <div className="relative aspect-[3/4] overflow-hidden bg-mist">
              <img
                src="/profile.png"
                alt="Mohan G Portrait"
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <p className="mt-2 text-center font-serif italic text-[10px] tracking-wide text-ink/65">
              Mohan G. — Developer
            </p>
          </div>

          {/* Card 2: Hanging Spider-Man */}
          <div className="absolute top-[8%] right-[2%] w-[44%] rotate-6 z-30 bg-white p-2 pb-5 rounded-[2px] shadow-[0_10px_30px_rgba(17,17,17,0.12)] transition-all duration-300 hover:scale-105 hover:z-40 hover:shadow-[0_18px_40px_rgba(17,17,17,0.18)] group">
            <div className="relative aspect-[3/4] overflow-hidden bg-mist">
              <img
                src="/image2.png"
                alt="Hanging Spider-Man"
                className="w-full h-full object-cover object-[center_60%] grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <p className="mt-2 text-center font-serif italic text-[10px] tracking-wide text-ink/65">
              Hang in there
            </p>
          </div>

          {/* Card 3: Crouched Spider-Man */}
          <div className="absolute bottom-[2%] left-[26%] w-[46%] -rotate-2 z-10 bg-white p-2 pb-5 rounded-[2px] shadow-[0_10px_30px_rgba(17,17,17,0.12)] transition-all duration-300 hover:scale-105 hover:z-40 hover:shadow-[0_18px_40px_rgba(17,17,17,0.18)] group">
            <div className="relative aspect-[3/4] overflow-hidden bg-mist">
              <img
                src="/image.png"
                alt="Crouched Spider-Man"
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <p className="mt-2 text-center font-serif italic text-[10px] tracking-wide text-ink/65">
              Spidey Presence
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
