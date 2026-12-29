"use client";

import { useRef, useEffect } from "react";
import { RevealText } from "@/components/animation/RevealText";
import { FadeIn } from "@/components/animation/FadeIn";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";
import { PartnerMark } from "@/components/partners/PartnerMarks";
import { PARTNERS, type Partner } from "@/lib/constants-partners";

const BENTO_TILE_CLASSES: Record<string, string> = {
  oci: "row-span-2 bg-gradient-to-br from-blue-800/50 to-blue-900/25 ring-blue-300/20",
  microsoft: "md:col-span-2",
  aws: "",
  assemblyai: "",
  meta: "",
  clicksend: "",
  postcoder: "md:col-span-2",
};

function BentoTile({ partner }: { partner: Partner }) {
  return (
    <article
      data-partner-tile
      className={`group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-orange-500/30 md:p-5 ${
        BENTO_TILE_CLASSES[partner.id] ?? ""
      }`}
    >
      <h3 className="text-dark-50">
        <PartnerMark id={partner.id} />
        <span className="sr-only">{partner.name}</span>
      </h3>

      {partner.chips && (
        <div className="flex flex-wrap gap-1.5 pt-3">
          {partner.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-blue-300"
            >
              {chip}
            </span>
          ))}
        </div>
      )}

      <p className="pt-3 text-xs leading-relaxed text-white/55 md:text-[13px]">
        {partner.description}
      </p>
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1 self-start text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 transition-colors hover:text-orange-400"
      >
        Visit site
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <path
            d="M2 8l6-6M3.5 2H8v4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="sr-only">— {partner.urlLabel} (opens in a new tab)</span>
      </a>
    </article>
  );
}

export function PartnersSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  const ordered = [
    ...PARTNERS.filter((p) => p.id === "oci"),
    ...PARTNERS.filter((p) => p.id === "aws"),
    ...PARTNERS.filter((p) => p.id === "assemblyai"),
    ...PARTNERS.filter((p) => p.id === "microsoft"),
    ...PARTNERS.filter((p) => p.id === "meta"),
    ...PARTNERS.filter((p) => p.id === "clicksend"),
    ...PARTNERS.filter((p) => p.id === "postcoder"),
  ];

  // Authored moment: each tile flies in from outside the grid and lands on its
  // dedicated slot. Skipped entirely for visitors who prefer reduced motion.
  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tiles = gsap.utils.toArray<HTMLElement>("[data-partner-tile]");
        const entrance = gsap.fromTo(
          tiles,
          {
            x: (i) => (i % 2 === 0 ? -320 : 320),
            y: 120,
            rotation: (i) => (i % 2 === 0 ? -4 : 4),
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            stagger: 0.08,
            paused: true,
          }
        );

        // Deep-linking to #partners jumps past the trigger start, so defer the
        // entrance until hydration and the hash scroll settle to keep it visible.
        const isHashArrival = window.location.hash === "#partners";
        let hashTimer: ReturnType<typeof setTimeout> | undefined;

        if (isHashArrival) {
          hashTimer = setTimeout(() => entrance.restart(), 150);
        }

        ScrollTrigger.create({
          trigger: gridRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            if (!isHashArrival) entrance.play();
          },
        });
        return () => {
          if (hashTimer) clearTimeout(hashTimer);
        };
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="partners" className="snap-section relative overflow-hidden py-16 md:py-24">
      {/* Ambient depth */}
      <div className="pointer-events-none absolute right-[-140px] top-[-180px] h-[600px] w-[600px] rounded-full bg-blue-700/25 blur-[120px]" />
      <div className="grid-pattern pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        {/* Copy */}
        <div>
          <RevealText
            as="h2"
            className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-dark-50 sm:text-4xl"
            highlightWords={["proudly", "integrate"]}
            highlightClassName="text-orange-500"
          >
            Technology partners we proudly integrate
          </RevealText>

          <FadeIn delay={0.4}>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
              Qall doesn&apos;t build everything itself. Seven specialised suppliers —
              each the best at what it does — assembled into one seamless platform
              for your brokerage.
            </p>
          </FadeIn>
        </div>

        {/* Bento grid */}
        <div ref={gridRef}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ordered.map((partner) => (
              <BentoTile key={partner.id} partner={partner} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
