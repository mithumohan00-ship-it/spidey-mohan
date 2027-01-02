import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SpiderSvg, SpiderWeb } from "./Decor.jsx";

export default function Loader({ onComplete, onExitComplete }) {
  const loaderRef = useRef(null);
  const percentRef = useRef(null);
  const spiderRef = useRef(null);
  const threadRef = useRef(null);
  const webRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const progressObj = { value: 0 };

      // Set initial styles
      gsap.set(webRef.current, { opacity: 0, scale: 0.8 });

      const tl = gsap.timeline({
        onComplete: () => {
          // Slide loader up when complete
          gsap.to(loaderRef.current, {
            yPercent: -100,
            duration: 1.1,
            ease: "power4.inOut",
            onStart: onComplete, // Trigger parent portfolio entrance animations
            onComplete: onExitComplete, // Unmount loader
          });
        },
      });

      // Animate web opacity and scale
      tl.to(
        webRef.current,
        {
          opacity: 0.12,
          scale: 1,
          duration: 1.8,
          ease: "power2.out",
        },
        0
      );

      // Animate thread height and spider descending together (spider is pushed by thread height)
      tl.to(
        threadRef.current,
        {
          height: "220px",
          duration: 2.2,
          ease: "power2.out",
        },
        0.2
      );

      tl.fromTo(
        spiderRef.current,
        { opacity: 0, scale: 0.4 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
        0.2
      );

      // Animate percentage text
      tl.to(
        progressObj,
        {
          value: 100,
          duration: 2.2,
          ease: "power2.out",
          onUpdate: () => {
            if (percentRef.current) {
              percentRef.current.innerText = `${Math.floor(progressObj.value)
                .toString()
                .padStart(2, "0")}`;
            }
          },
        },
        0
      );

      // Small dramatic delay at 100% before transition
      tl.to({}, { duration: 0.4 });
    }, loaderRef);

    return () => ctx.revert();
  }, [onComplete, onExitComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111111] text-[#f3f1ee] select-none overflow-hidden"
    >
      {/* Spider hanging from top thread */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
        {/* Thread line */}
        <div ref={threadRef} className="w-[1.2px] bg-[#c92a2f]/70 origin-top" style={{ height: "0px" }} />
        {/* Spider rotated upside-down */}
        <div ref={spiderRef} className="text-[#c92a2f] -mt-1 origin-top">
          <SpiderSvg className="w-8 h-8 rotate-180" />
        </div>
      </div>

      {/* Large faint background web */}
      <div
        ref={webRef}
        className="absolute w-[90vmin] h-[90vmin] text-[#f3f1ee] pointer-events-none"
      >
        <SpiderWeb className="w-full h-full" />
      </div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="font-display text-[15vw] md:text-[8rem] font-black tracking-tighter leading-none text-[#c92a2f]">
          <span ref={percentRef}>00</span>
          <span className="text-[#f3f1ee]/40 text-[7vw] md:text-[4rem] font-light ml-1">%</span>
        </div>
        <p className="mt-4 text-[10px] uppercase tracking-[0.4em] text-[#f3f1ee]/50">
          Weaving experiences
        </p>
      </div>
    </div>
  );
}
