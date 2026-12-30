"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";
import { PartnerMark } from "@/components/partners/PartnerMarks";
import { PARTNERS, type Partner } from "@/lib/constants-partners";

const BENTO_TILE_CLASSES: Record<string, string> = {
  oci: "lg:col-span-2",
  microsoft: "lg:col-span-2",
  postcoder: "sm:col-span-2 lg:col-span-1",
};

function BentoTile({ partner }: { partner: Partner }) {
  return (
    <article
      data-partner-tile
      className={`flex min-h-48 flex-col rounded-xl border border-white/10 bg-white/[0.03] p-5 ${
        BENTO_TILE_CLASSES[partner.id] ?? ""
      }`}
    >
      <span className="self-start rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-blue-300">
        {partner.capability}
      </span>
      <h3 className="mt-4 flex min-h-8 items-center text-dark-50">
        <PartnerMark id={partner.id} />
        <span className="sr-only">{partner.name}</span>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-white/65">
        {partner.description}
      </p>
    </article>
  );
}

export function PartnersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const ordered = [
    ...PARTNERS.filter((p) => p.id === "oci"),
    ...PARTNERS.filter((p) => p.id === "aws"),
    ...PARTNERS.filter((p) => p.id === "assemblyai"),
    ...PARTNERS.filter((p) => p.id === "microsoft"),
    ...PARTNERS.filter((p) => p.id === "meta"),
    ...PARTNERS.filter((p) => p.id === "clicksend"),
    ...PARTNERS.filter((p) => p.id === "postcoder"),
  ];

  useEffect(() => {
    if (
      !sectionRef.current ||
      !bentoRef.current ||
      !headingRef.current ||
      !descriptionRef.current
    ) {
      return;
    }
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const tiles = gsap.utils.toArray<HTMLElement>("[data-partner-tile]");
      const entrance = gsap.timeline({ paused: true });
      let hasPlayed = false;
      let previousCenterOffset: number | null = null;

      const playWhenCentered = () => {
        const section = sectionRef.current;
        if (!section) return false;

        const rect = section.getBoundingClientRect();
        const centerOffset =
          rect.top + rect.height / 2 - window.innerHeight / 2;
        const crossedCenter =
          previousCenterOffset === null
            ? centerOffset <= 0 &&
              rect.top < window.innerHeight &&
              rect.bottom > 0
            : (previousCenterOffset > 0 && centerOffset <= 0) ||
              (previousCenterOffset < 0 && centerOffset >= 0);

        previousCenterOffset = centerOffset;
        if (!crossedCenter || hasPlayed) return false;

        hasPlayed = true;
        if (!prefersReducedMotion) entrance.play(0);
        return true;
      };

      entrance.fromTo(
        headingRef.current,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power2.out",
          immediateRender: false,
        }
      );
      entrance.fromTo(
        descriptionRef.current,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          immediateRender: false,
        },
        0.08
      );
      entrance.fromTo(
        bentoRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
          immediateRender: false,
        },
        0.08
      );
      entrance.fromTo(
        tiles,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.38,
          ease: "power2.out",
          stagger: 0.08,
          immediateRender: false,
        },
        0.18
      );

      ScrollTrigger.create({
        id: "partners-center-reveal",
        trigger: sectionRef.current,
        start: () => {
          const rect = sectionRef.current!.getBoundingClientRect();
          return Math.max(
            0,
            rect.top +
              window.scrollY +
              rect.height / 2 -
              window.innerHeight / 2
          );
        },
        end: "max",
        refreshPriority: -1,
        markers: process.env.NODE_ENV !== "production",
        onEnter: (self) => {
          if (playWhenCentered()) self.kill();
        },
        onUpdate: (self) => {
          if (playWhenCentered()) self.kill();
        },
        onRefresh: (self) => {
          if (playWhenCentered()) self.kill();
        },
      });
    }, sectionRef);

    const refreshFrame = window.requestAnimationFrame(() =>
      ScrollTrigger.refresh()
    );

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="partners" className="relative py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        {/* Copy */}
        <div>
          <h2
            ref={headingRef}
            className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-dark-50 sm:text-4xl"
          >
            <span className="text-orange-500">Enterprise-grade infrastructure</span>, built into every workflow
          </h2>

          <p
            ref={descriptionRef}
            className="mt-5 max-w-lg text-lg leading-relaxed text-white/80"
          >
            From encrypted backups and archived call recordings to UK bank
            verification and secure sign-in, Qall brings seven proven
            technologies into one platform for your brokerage.
          </p>
        </div>

        <div
          ref={bentoRef}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ordered.map((partner) => (
            <BentoTile key={partner.id} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}
