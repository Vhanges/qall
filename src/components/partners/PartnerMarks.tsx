import type { ReactNode } from "react";

/*
 * White monochrome partner marks for the dark theme.
 * Drawn as typographic wordmarks + simple glyphs so every mark carries equal
 * optical weight. Official full-colour artwork can replace these once
 * stakeholders approve final logos (NEWQALL-293).
 */

interface MarkProps {
  className?: string;
}

function OracleMark({ className = "" }: MarkProps) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="font-heading text-2xl font-bold uppercase tracking-[0.14em]">Oracle</span>
      <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-dark-50/60">
        OCI
      </span>
    </span>
  );
}

function AwsMark({ className = "" }: MarkProps) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="font-heading text-3xl font-bold lowercase tracking-[-0.02em]">aws</span>
      <svg
        width="44"
        height="12"
        viewBox="0 0 36 10"
        fill="none"
        aria-hidden="true"
        className="mt-1.5 text-dark-50"
      >
        <path
          d="M2 3.5c8 5 20 5 28.5-.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M28.6 0.9L34.5 2.6L29.4 5.6Z" fill="currentColor" />
      </svg>
    </span>
  );
}

function MicrosoftMark({ className = "" }: MarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="22" height="22" viewBox="0 0 21 21" aria-hidden="true">
        <rect x="0.5" y="0.5" width="9" height="9" fill="currentColor" />
        <rect x="11.5" y="0.5" width="9" height="9" fill="currentColor" />
        <rect x="0.5" y="11.5" width="9" height="9" fill="currentColor" />
        <rect x="11.5" y="11.5" width="9" height="9" fill="currentColor" />
      </svg>
      <span className="font-body text-2xl font-semibold tracking-[-0.02em]">Microsoft</span>
    </span>
  );
}

function MetaMark({ className = "" }: MarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"
        />
      </svg>
      <span className="font-heading text-2xl font-bold tracking-[-0.02em]">Meta</span>
    </span>
  );
}

function ClickSendMark({ className = "" }: MarkProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path
          d="M1.5 9.2L18.5 2l-5.6 15.5-3.3-5.8L1.5 9.2z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M9.6 11.7L18.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="font-body text-2xl font-semibold lowercase tracking-[-0.01em]">clicksend</span>
    </span>
  );
}

function AssemblyAiMark({ className = "" }: MarkProps) {
  return (
    <span className={`inline-flex flex-col items-start leading-none ${className}`}>
      <span className="font-heading text-2xl font-semibold tracking-[-0.02em]">
        Assembly<span className="font-bold">AI</span>
      </span>
      <svg width="56" height="6" viewBox="0 0 52 5" aria-hidden="true" className="mt-2 text-dark-50">
        <rect x="0" y="0" width="3" height="5" rx="1.5" fill="currentColor" opacity="0.35" />
        <rect x="8" y="1" width="3" height="4" rx="1.5" fill="currentColor" opacity="0.55" />
        <rect x="16" y="0" width="3" height="5" rx="1.5" fill="currentColor" opacity="0.8" />
        <rect x="24" y="1.5" width="3" height="3.5" rx="1.5" fill="currentColor" />
        <rect x="32" y="0" width="3" height="5" rx="1.5" fill="currentColor" opacity="0.8" />
        <rect x="40" y="1" width="3" height="4" rx="1.5" fill="currentColor" opacity="0.55" />
        <rect x="48" y="0" width="3" height="5" rx="1.5" fill="currentColor" opacity="0.35" />
      </svg>
    </span>
  );
}

function PostcoderMark({ className = "" }: MarkProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="21" height="21" viewBox="0 0 20 20" aria-hidden="true">
        <path
          d="M10 1.5a6.2 6.2 0 0 0-6.2 6.2c0 4.6 6.2 10.8 6.2 10.8s6.2-6.2 6.2-10.8A6.2 6.2 0 0 0 10 1.5z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="10" cy="7.7" r="2.1" stroke="currentColor" strokeWidth="1.6" fill="none" />
      </svg>
      <span className="font-body text-2xl font-semibold tracking-[-0.01em]">Postcoder</span>
    </span>
  );
}

export const PARTNER_MARKS: Record<string, (props: MarkProps) => ReactNode> = {
  oci: OracleMark,
  aws: AwsMark,
  microsoft: MicrosoftMark,
  meta: MetaMark,
  clicksend: ClickSendMark,
  assemblyai: AssemblyAiMark,
  postcoder: PostcoderMark,
};

export function PartnerMark({ id, className }: { id: string; className?: string }) {
  const Mark = PARTNER_MARKS[id];
  if (!Mark) return null;
  return <Mark className={className} />;
}
