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
      tabIndex={-1}
      ref={rootRef}
      className="relative min-h-[100svh] scroll-mt-20 overflow-hidden bg-paper pt-20 outline-none md:pt-24"
    >
      <div className="hero-web hero-web-left web-blend pointer-events-none absolute -left-16 -top-10 z-0 w-[46vw] max-w-[520px] text-ink">
        <div className="mx-auto h-16 w-px bg-ink/25 md:h-24" />
        <SpiderWeb className="w-full" />
      </div>
      <div className="hero-web hero-web-right web-blend pointer-events-none absolute -right-20 -top-8 z-0 w-[40vw] max-w-[460px] text-ink">
        <div className="mx-auto h-12 w-px bg-ink/25 md:h-20" />
        <SpiderWeb className="w-full" flip />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-end gap-3 px-5 md:min-h-[calc(100svh-6rem)] md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:px-10">
        <div className="pb-0 md:pb-20">
          <p className="hero-copy mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent md:mb-6 md:text-[11px] md:tracking-[0.32em]">
            <SpiderSvg className="h-4 w-4" />
            Bengaluru · Web Developer
          </p>

          <h1 className="font-display text-[clamp(2.9rem,13.5vw,4.5rem)] font-extrabold leading-[0.84] tracking-[-0.04em] uppercase md:text-[clamp(3.4rem,15vw,7.2rem)] md:leading-[0.82]">
            <span className="hero-line block">Mohan</span>
            <span className="hero-line block text-accent">Builds</span>
          </h1>

          <p className="hero-copy mt-3 max-w-md font-serif text-lg italic leading-snug text-ink/75 md:mt-6 md:text-2xl">
            Responsive interfaces, REST-driven products, and work that holds together under pressure.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5 md:mt-8 md:gap-3">
            <a
              href="#work"
              className="hero-cta inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-paper shadow-[0_10px_24px_rgba(17,17,17,0.18)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(17,17,17,0.22)] md:px-6 md:py-3 md:text-[11px]"
            >
              View work
            </a>
            <a
              href="#contact"
              className="hero-cta inline-flex items-center rounded-full border border-ink/20 bg-surface/60 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] transition-transform duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent md:px-6 md:py-3 md:text-[11px]"
            >
              Contact
            </a>
          </div>
        </div>

        <div
          ref={photoWrapRef}
          className="relative flex items-end justify-center md:justify-end self-end"
        >
          {/* Subtle crimson halo behind standing cutout */}
          <div className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 md:left-auto md:right-12 md:translate-x-0 h-[55%] w-[65%] max-w-[300px] rounded-full bg-accent/12 blur-3xl" />

          <img
            src="/profile-cutout.png"
            alt="Mohan G standing in Spider-Man suit"
            className="relative z-10 h-[44svh] max-h-[400px] min-h-[250px] w-auto object-contain object-bottom grayscale transition-all duration-500 hover:grayscale-0 md:h-[78svh] md:max-h-[760px] md:min-h-[360px] md:mr-6"
            style={{
              filter: "drop-shadow(0 20px 30px rgba(17,17,17,0.18))",
            }}
          />
        </div>
      </div>
    </section>
  );
}
