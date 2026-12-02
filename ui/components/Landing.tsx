import Link from "next/link";
import type { ReactNode } from "react";

/** Terminal-style panel with the corner brackets used across Spoticker. */
export function Panel({
  children,
  className = "",
  highlight = false,
}: {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
}) {
  const corner = highlight ? "border-[rgba(0,255,136,0.6)]" : "border-[rgba(0,255,136,0.3)]";
  return (
    <div
      className={`relative rounded-lg border backdrop-blur-sm ${
        highlight
          ? "border-[rgba(0,255,136,0.35)] bg-[rgba(0,40,24,0.55)] shadow-[0_0_32px_rgba(0,255,136,0.08)]"
          : "border-[rgba(0,255,136,0.1)] bg-[rgba(4,14,10,0.9)]"
      } ${className}`}
    >
      <span className={`absolute top-0 left-0 w-3 h-3 border-t border-l ${corner} pointer-events-none`} />
      <span className={`absolute top-0 right-0 w-3 h-3 border-t border-r ${corner} pointer-events-none`} />
      <span className={`absolute bottom-0 left-0 w-3 h-3 border-b border-l ${corner} pointer-events-none`} />
      <span className={`absolute bottom-0 right-0 w-3 h-3 border-b border-r ${corner} pointer-events-none`} />
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[10px] tracking-[0.25em] text-[#42c880] uppercase">{"// "}{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-2 max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#c8f0dc]">{title}</h2>
      {children && (
        <p className="text-[#8ec4a6] text-sm font-mono leading-relaxed">{children}</p>
      )}
    </div>
  );
}

export function PrimaryCta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded border border-[rgba(0,255,136,0.5)] bg-[rgba(0,255,136,0.12)] px-4 py-2.5 font-mono text-sm text-[#00ff88] tracking-wide hover:bg-[rgba(0,255,136,0.2)] hover:shadow-[0_0_18px_rgba(0,255,136,0.25)] transition-all"
    >
      {children} <span aria-hidden>→</span>
    </Link>
  );
}

export function SecondaryCta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded border border-[rgba(0,255,136,0.15)] px-4 py-2.5 font-mono text-sm text-[#8ec4a6] tracking-wide hover:border-[rgba(0,255,136,0.4)] hover:text-[#c8f0dc] transition-colors"
    >
      {children}
    </Link>
  );
}
