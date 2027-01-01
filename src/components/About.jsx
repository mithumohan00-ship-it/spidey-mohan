import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SpiderSvg, SpiderWeb } from "./Decor.jsx";

gsap.registerPlugin(ScrollTrigger);

const TECH = ["React", "Node.js", "Express", "PostgreSQL", "MongoDB", "Docker"];

export default function About() {
  const rootRef = useRef(null);
  const hangRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      const drop = isMobile ? -260 : -360;

      gsap.set(".about-web", { y: -220, opacity: 0 });
      gsap.set(".about-eyebrow", { x: -48, opacity: 0, clipPath: "inset(0 100% 0 0)" });
      gsap.set(".about-heading", { y: 64, clipPath: "inset(100% 0 0 0)" });
      gsap.set(".about-copy", { y: 40, opacity: 0, rotateX: -45, transformOrigin: "50% 100%" });
      gsap.set(".tech-pill", { scale: 0.5, opacity: 0, y: 20 });
      gsap.set(hangRef.current, { y: drop, autoAlpha: 0, transformOrigin: "51.45% top" });

      const startAmbient = () => {
        gsap.to(hangRef.current, {
          rotate: isMobile ? 1.8 : 2.6,
          duration: 3.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });

        gsap.to(".about-web-left", {
          rotate: 6,
          duration: 22,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
        gsap.to(".about-web-right", {
          rotate: -6,
          duration: 24,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });

        gsap.utils.toArray(".tech-pill").forEach((pill, i) => {
          gsap.to(pill, {
            y: i % 2 === 0 ? -6 : 6,
            duration: 2.4 + (i % 3) * 0.35,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            delay: i * 0.12,
          });
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 72%",
          once: true,
        },
        onComplete: startAmbient,
      });

      tl.to(".about-web", {
        y: 0,
        opacity: 0.16,
        duration: 1.4,
        stagger: 0.1,
        ease: "elastic.out(0.72, 0.52)",
      })
        .to(
          ".about-eyebrow",
          { x: 0, opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 0.85 },
          0.18
        )
        .to(
          ".about-heading",
          { y: 0, clipPath: "inset(0% 0 0 0)", duration: 1.05 },
          0.28
        )
        .to(
          hangRef.current,
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.55,
            ease: "elastic.out(0.76, 0.48)",
          },
          0.22
        )
        .to(
          ".about-copy",
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.95,
            stagger: 0.15,
            ease: "back.out(1.4)",
          },
          0.55
        )
        .to(
          ".tech-pill",
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "back.out(1.5)",
          },
          0.85
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={rootRef}
      className="relative scroll-mt-24 overflow-hidden border-t border-ink/10 bg-paper pb-14 md:pb-28"
    >
      <div className="about-web about-web-left pointer-events-none absolute left-[-4%] top-0 z-0 w-[38vw] max-w-[420px] text-ink mix-blend-multiply">
        <div className="mx-auto h-14 w-px bg-ink/20 md:h-24" />
        <SpiderWeb className="w-full" />
      </div>
      <div className="about-web about-web-right pointer-events-none absolute right-[-6%] top-0 z-0 w-[34vw] max-w-[380px] text-ink mix-blend-multiply">
        <div className="mx-auto h-12 w-px bg-ink/20 md:h-20" />
        <SpiderWeb className="w-full" flip />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-6 px-5 pt-14 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:px-10 md:pt-0">
        {/* Hanging upside-down Spider-Man cutout: behind text on mobile, left column on desktop */}
        <div className="pointer-events-none absolute right-2 top-0 z-0 flex justify-end md:pointer-events-auto md:static md:z-auto md:justify-start">
          <div ref={hangRef} className="group relative flex w-[180px] flex-col items-start sm:w-[210px] md:w-[340px] md:ml-4">
            <img
              src="/image2-cutout.png"
              alt="Mohan G hanging upside down in Spider-Man suit"
              className="w-full h-auto select-none opacity-[0.18] grayscale transition-all duration-500 group-hover:grayscale-0 md:opacity-100"
              style={{
                filter: "drop-shadow(0 18px 28px rgba(17,17,17,0.16))",
              }}
            />
          </div>
        </div>

        <div className="relative z-10 pt-0 md:pt-28">
          <p className="about-eyebrow mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-accent md:mb-5 md:text-[11px] md:tracking-[0.32em]">
            <SpiderSvg className="h-4 w-4" />
            The person behind the work
          </p>

          <h2 className="about-heading font-serif text-4xl italic uppercase leading-[0.92] md:text-7xl md:leading-[0.9]">
            Built to
            <span className="block text-accent">hold weight</span>
          </h2>

          <div
            className="mt-5 max-w-xl space-y-4 font-serif text-base leading-relaxed text-ink/80 md:mt-8 md:space-y-5 md:text-xl"
            style={{ perspective: "1000px" }}
          >
            <p className="about-copy">
              I am Mohan G, a Computer Science student at Sapthagiri NPS University and a web
              developer based in Bengaluru. I care about interfaces that feel considered, load
              quickly, and stay readable.
            </p>
            <p className="about-copy">
              At Skillcraft Technology I built responsive pages in HTML, CSS and JavaScript,
              shipped React features, and connected REST APIs so products could move real data —
              not just mock screens.
            </p>
            <p className="about-copy">
              Outside the editor I coach chess and badminton, and I still treat every brief like a
              problem to solve cleanly with a team.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 md:mt-10 md:gap-2.5">
            {TECH.map((name) => (
              <span
                key={name}
                className="tech-pill cursor-default rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink shadow-[0_6px_16px_rgba(17,17,17,0.06)] transition-colors duration-200 hover:bg-accent hover:text-white hover:shadow-[0_10px_20px_rgba(143,20,24,0.18)] md:px-4 md:py-2 md:text-[11px]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
