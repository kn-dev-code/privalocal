import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 text-primary">
      <span className="size-3.5 shrink-0 rounded-[2px] bg-accent" aria-hidden />
      <span className="font-display text-[15px] font-bold tracking-tight">
        PRIVALOCAL
      </span>
    </Link>
  );
}
