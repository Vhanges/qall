"use client";

import { RevealText } from "@/components/animation/RevealText";
import { FadeIn } from "@/components/animation/FadeIn";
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
      className={`group relative flex min-h-[140px] flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-orange-500/30 md:p-6 ${
        BENTO_TILE_CLASSES[partner.id] ?? ""
      }`}
    >
      <h3 className="flex h-9 items-center text-dark-50">
        <PartnerMark id={partner.id} />
        <span className="sr-only">{partner.name}</span>
      </h3>

      {partner.chips && (
        <div className="flex flex-wrap gap-2 pt-6">
          {partner.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-blue-300"
            >
              {chip}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto pt-5">
        <p className="text-xs leading-relaxed text-white/55 md:text-[13px]">
          {partner.description}
        </p>
        <a
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 transition-colors hover:text-orange-400"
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
      </div>
    </article>
  );
}

export function BentoHero() {
  const ordered = [
    ...PARTNERS.filter((p) => p.id === "oci"),
    ...PARTNERS.filter((p) => p.id === "aws"),
    ...PARTNERS.filter((p) => p.id === "assemblyai"),
    ...PARTNERS.filter((p) => p.id === "microsoft"),
    ...PARTNERS.filter((p) => p.id === "meta"),
    ...PARTNERS.filter((p) => p.id === "clicksend"),
    ...PARTNERS.filter((p) => p.id === "postcoder"),
  ];

  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40">
      {/* Ambient depth */}
      <div className="pointer-events-none absolute right-[-140px] top-[-180px] h-[600px] w-[600px] rounded-full bg-blue-700/25 blur-[120px]" />
      <div className="grid-pattern pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        {/* Copy */}
        <div>
          <RevealText
            as="h1"
            className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-dark-50 sm:text-5xl"
            highlightWords={["behind"]}
            highlightClassName="text-orange-500"
          >
            The platforms behind every call
          </RevealText>

          <FadeIn delay={0.4}>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
              We deliberately don&apos;t build everything ourselves. Qall assembles the
              industry&apos;s best suppliers into one seamless platform for your
              brokerage.
            </p>
          </FadeIn>

          <FadeIn delay={0.55}>
            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-white/60">
              Seven specialised suppliers, each the best at what it does — assembled
              so your brokerage never has to maintain the plumbing itself.
            </p>
          </FadeIn>

          <FadeIn delay={0.7}>
            <a
              href="/contact#booking"
              className="mt-8 inline-block rounded-xl bg-gradient-to-r from-orange-500 to-orange-400 px-7 py-3.5 font-semibold text-dark-900 shadow-lg shadow-orange-500/20 transition-transform duration-300 hover:scale-[1.02]"
            >
              Book a Demo
            </a>
          </FadeIn>
        </div>

        {/* Bento grid */}
        <FadeIn delay={0.2} y={30} duration={0.8}>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {ordered.map((partner) => (
              <BentoTile key={partner.id} partner={partner} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
