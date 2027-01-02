import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SpiderWeb } from "./Decor.jsx";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "SafeOps",
    description: "Two-tier zero-trust AIOps observability platform that strips secrets and hashes hostnames locally before sending sanitized telemetry for anomaly detection and incident correlation.",
    tech: ["Python", "FastAPI", "SQLite", "Pydantic", "JavaScript"],
    git: "https://github.com/mithumohan00-ship-it/SafeOps",
    badge: "🔒 AIOps Hackathon",
    type: "Hackathon"
  },
  {
    title: "MARS-X",
    description: "Autonomous human Marswalk mission planner and 3D terrain traversal simulator built for the NASA Space Apps Challenge with real-time EVA telemetry and WebGL shaders.",
    tech: ["React 19", "Three.js", "Vite", "WebGL 2.0", "JavaScript"],
    git: "https://github.com/mithumohan00-ship-it/mars-x",
    badge: "🚀 NASA Space Apps",
    type: "Hackathon"
  },
  {
    title: "Attendify",
    description: "Minimalist attendance and automated parent notification platform with trainer-centric roll call, WhatsApp alert staging, a live phone preview, and Supabase sync.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vite"],
    git: "https://github.com/mithumohan00-ship-it/Atendify",
    badge: "Full-Stack Web",
    type: "Software"
  },
  {
    title: "SkyReserve",
    description: "Full-stack airline seat reservation platform pairing a Java backend powered by MergeSort, Binary Search, and Priority Queues with a React + Tailwind CSS frontend.",
    tech: ["Java", "React", "Tailwind CSS", "DSA", "REST API"],
    git: "https://github.com/mithumohan00-ship-it/Sky-reserve",
    badge: "Full-Stack Web",
    type: "Software"
  },
  {
    title: "GlassCourt",
    description: "Court-side badminton scoring web app with configurable sets and target points, live timer, serve tracking, undo/history, and shareable PNG match summaries.",
    tech: ["HTML5", "CSS3", "JavaScript", "Canvas"],
    git: "https://github.com/mithumohan00-ship-it/Glass-court",
    badge: "Interactive Web App",
    type: "Software"
  },
  {
    title: "CivicEye",
    description: "AI-powered civic infrastructure monitoring system that detects/reports public infrastructure issues and visualizes them dynamically on maps.",
    tech: ["AI", "Computer Vision", "Supabase", "Leaflet"],
    git: "https://github.com/mithumohan00-ship-it/CivicEye.git",
    badge: "Featured AI Project",
    type: "Software"
  },
  {
    title: "ParkWare",
    description: "Smart parking management system featuring slot occupancy detection, VIP zone allocation, EV charging logs, and violation tracking.",
    tech: ["Web", "Supabase", "localStorage", "Maps API"],
    git: "https://github.com/mithumohan00-ship-it/Parware.git",
    badge: "Full-Stack Web",
    type: "Software"
  },
  {
    title: "Food Nutrition Analysis",
    description: "Interactive analytics dashboard parsing large nutrition datasets to generate dynamic visualizations and dietary insights.",
    tech: ["Python", "Streamlit", "Pandas", "NumPy", "Matplotlib", "Plotly"],
    git: "https://github.com/mithumohan00-ship-it/food-analysis.git",
    badge: "Data Science",
    type: "Software"
  },
  {
    title: "RFID Attendance System",
    description: "IoT hardware integration tracking attendance using ESP32 and RC522 modules, displaying status on LCD, and syncing via Wi-Fi.",
    tech: ["ESP32", "RC522 RFID", "LCD Interface", "Wi-Fi API"],
    git: "https://github.com/ajayLegion/attendance-system-using-ESP32.git",
    badge: "IoT / Hardware",
    type: "Hardware"
  },
  {
    title: "Educa",
    description: "Comprehensive student progress tracker and management system, incorporating attendance logging and performance analytics.",
    tech: ["React", "Vite", "Tailwind CSS", "REST API"],
    git: "https://github.com/mithumohan00-ship-it/educa.git",
    badge: "React / Vite App",
    type: "Software"
  },
  {
    title: "Bot or Not",
    description: "Gamified interactive client-side CAPTCHA test testing user reflex patterns to distinguish human activity from bots.",
    tech: ["HTML5", "CSS3", "JavaScript", "Algorithms"],
    git: "https://github.com/mithumohan00-ship-it/bot-or-not.git",
    badge: "Interactive Game",
    type: "Software"
  },
  {
    title: "ForU",
    description: "A web platform and custom digital project launched as a responsive personal product experiment.",
    tech: ["HTML/CSS/JS", "Vercel Deployment"],
    git: "https://github.com/mithumohan00-ship-it/ForU.git",
    badge: "Web Experiment",
    type: "Software"
  },
  {
    title: "Blue Bus",
    description: "OOP-driven Java-based bus ticket booking system with route allocation, seat booking, and customer management.",
    tech: ["Java", "OOP principles", "Console System"],
    git: "https://github.com/mithumohan00-ship-it/BlueBus.git",
    badge: "Java CLI Core",
    type: "Software"
  },
  {
    title: "Silicone Invites",
    description: "Invitation-focused startup concept providing personalized, high-performance digital invitations for special events.",
    tech: ["Web Design", "Startup Concept", "Prototyping"],
    git: null,
    badge: "💡 Startup Concept",
    type: "Startup"
  },
  {
    title: "FreqDraw",
    description: "Startup project in progress focusing on creative canvas interactions and frequency-based vector drawing tools.",
    tech: ["Concept", "HTML5 Canvas", "Web Audio API"],
    git: null,
    badge: "💡 Under Development",
    type: "Startup"
  }
];

export default function Projects() {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  const handleCardClick = (idx) => {
    const trigger = ScrollTrigger.getById("projects-trigger");
    if (!trigger) return;
    const start = trigger.start;
    const end = trigger.end;
    // Calculate scroll position corresponding to this project card index
    const scrollPos = start + (idx / (PROJECTS.length - 1)) * (end - start);
    window.scrollTo({
      top: scrollPos + 2, // slightly offset to ensure trigger updates
      behavior: "smooth"
    });
  };

  const handlePrev = () => {
    if (index > 0) {
      handleCardClick(index - 1);
    }
  };

  const handleNext = () => {
    if (index < PROJECTS.length - 1) {
      handleCardClick(index + 1);
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // 1. Reset all cards to their initial stacked state
    PROJECTS.forEach((_, idx) => {
      const cardEl = track.children[idx];
      if (!cardEl) return;

      gsap.killTweensOf(cardEl);

      if (idx === 0) {
        gsap.set(cardEl, { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 30 });
      } else if (idx === 1) {
        gsap.set(cardEl, { x: 0, y: 16, rotate: 2.5, scale: 0.96, opacity: 0.85, zIndex: 20 });
      } else if (idx === 2) {
        gsap.set(cardEl, { x: 0, y: 32, rotate: -2, scale: 0.92, opacity: 0.5, zIndex: 10 });
      } else {
        gsap.set(cardEl, { x: 0, y: 32, rotate: 0, scale: 0.88, opacity: 0, zIndex: 0 });
      }
    });

    // 2. Build the scroll-scrubbed swipe timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        id: "projects-trigger",
        trigger: rootRef.current,
        start: "top top",
        end: `+=${PROJECTS.length * 300}`, // Scroll distance for deck swipes
        pin: true,
        scrub: 0.5, // Snappy, non-laggy response
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress * (PROJECTS.length - 1);
          setIndex(Math.min(PROJECTS.length - 1, Math.round(progress)));
        }
      }
    });

    // 3. Add swipe tweens to timeline for each card transition
    PROJECTS.forEach((_, idx) => {
      if (idx === PROJECTS.length - 1) return;

      const currentCard = track.children[idx];
      const nextCard = track.children[idx + 1];
      const nextNextCard = track.children[idx + 2];
      const nextNextNextCard = track.children[idx + 3];

      // Alternate swipe direction left and right
      const swipeDirection = idx % 2 === 0 ? 1 : -1;
      const targetX = swipeDirection * (window.innerWidth > 768 ? 600 : 400);
      const targetRotate = swipeDirection * 30;

      const stepLabel = `swipe-${idx}`;
      tl.addLabel(stepLabel);

      // Swipe out the top card
      tl.to(currentCard, {
        x: targetX,
        rotate: targetRotate,
        opacity: 0,
        ease: "none"
      }, stepLabel);

      // Promote the next card to active position
      if (nextCard) {
        tl.to(nextCard, {
          y: 0,
          rotate: 0,
          scale: 1,
          opacity: 1,
          zIndex: 30,
          ease: "none"
        }, stepLabel);
      }

      // Promote the third card to second spot
      if (nextNextCard) {
        tl.to(nextNextCard, {
          y: 16,
          rotate: 2.5,
          scale: 0.96,
          opacity: 0.85,
          zIndex: 20,
          ease: "none"
        }, stepLabel);
      }

      // Promote the fourth card to third spot
      if (nextNextNextCard) {
        tl.to(nextNextNextCard, {
          y: 32,
          rotate: -2,
          scale: 0.92,
          opacity: 0.5,
          zIndex: 10,
          ease: "none"
        }, stepLabel);
      }
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      tl.kill();
      const trigger = ScrollTrigger.getById("projects-trigger");
      if (trigger) trigger.kill();
    };
  }, []);

  return (
    <section
      id="projects"
      ref={rootRef}
      className="relative bg-paper text-ink h-[100svh] min-h-[580px] flex flex-col justify-between py-8 md:h-screen md:min-h-[600px] md:py-16 overflow-hidden border-t border-ink/10"
    >
      {/* Subtle Spider Web Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-[90vw] max-w-[650px] aspect-square text-ink/[0.03]">
        <SpiderWeb className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 flex flex-col items-center w-full">
        {/* Title */}
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent md:text-[11px] md:tracking-[0.32em]">
            Projects Showcase
          </p>
          <h2 className="mt-2 font-serif text-4xl italic uppercase md:mt-4 md:text-7xl">
            Web of Projects
          </h2>
          <p className="mt-2 text-[10px] tracking-wider text-ink/50 uppercase md:mt-4 md:text-xs">
            Scroll down the page or click buttons to swipe cards · {index + 1} / {PROJECTS.length}
          </p>
        </div>
      </div>

      {/* 3D Stacked Deck (Vertically Centered) */}
      <div className="relative z-10 w-full h-[350px] md:h-[460px] overflow-visible flex-grow flex items-center justify-center">
        <div ref={trackRef} className="relative w-[min(86vw,310px)] h-[340px] md:w-[380px] md:h-[430px]">
          {PROJECTS.map((project, idx) => {
            const isActive = idx === index;

            return (
              <div
                key={idx}
                onClick={() => !isActive && handleCardClick(idx)}
                className={`absolute inset-0 rounded-[3px] border p-5 md:p-6 flex flex-col justify-between select-none group cursor-pointer ${
                  isActive
                    ? "bg-surface border-accent shadow-[0_20px_48px_rgba(143,20,24,0.12)]"
                    : "bg-surface/95 border-ink/10 shadow-[0_8px_20px_rgba(17,17,17,0.04)]"
                }`}
              >
                {/* Custom hanging spider-web thread on hover */}
                <div className="absolute top-[-42px] left-1/2 -translate-x-1/2 w-[1px] h-0 bg-accent/60 opacity-0 transition-all duration-300 group-hover:h-[42px] group-hover:opacity-100 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-accent font-semibold">
                      {project.type}
                    </span>
                    {project.badge && (
                      <span className="text-[8px] uppercase tracking-wider bg-accent/10 text-accent px-2 py-0.5 rounded-[2px] font-semibold">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-4 font-serif text-[15px] leading-relaxed text-ink/70 line-clamp-5">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="bg-paper border border-ink/5 text-ink/75 px-2 py-0.5 rounded-[2px] text-[8px] font-semibold uppercase tracking-wider"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  {project.git ? (
                    <a
                      href={project.git}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => {
                        if (!isActive) {
                          e.preventDefault();
                        } else {
                          e.stopPropagation();
                        }
                      }}
                      className={`mt-4 md:mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full border border-accent bg-accent/5 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent transition-all duration-200 ${
                        isActive ? "hover:bg-accent hover:text-white" : "pointer-events-none opacity-50"
                      }`}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      View Source
                    </a>
                  ) : (
                    <span className="mt-4 md:mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full border border-ink/10 bg-ink/5 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40 cursor-default">
                      {project.badge || "Concept Model"}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 flex flex-col items-center w-full">
        {/* Navigation Controls */}
        <div className="flex items-center gap-5 mt-3 md:gap-6 md:mt-6">
          <button
            onClick={handlePrev}
            disabled={index === 0}
            aria-label="Previous Card"
            className="h-12 w-12 rounded-full border border-ink/15 hover:border-accent hover:text-accent transition-all duration-200 flex items-center justify-center bg-surface shadow-[0_4px_12px_rgba(17,17,17,0.04)] disabled:opacity-30 disabled:pointer-events-none cursor-pointer hover:-translate-y-0.5 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            disabled={index === PROJECTS.length - 1}
            aria-label="Next Card"
            className="h-12 w-12 rounded-full border border-ink/15 hover:border-accent hover:text-accent transition-all duration-200 flex items-center justify-center bg-surface shadow-[0_4px_12px_rgba(17,17,17,0.04)] disabled:opacity-30 disabled:pointer-events-none cursor-pointer hover:-translate-y-0.5 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
