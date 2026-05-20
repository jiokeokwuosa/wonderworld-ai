import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/utils";

type HubCardProps = {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accentClassName: string;
};

export function HubCard({
  href,
  title,
  description,
  icon: Icon,
  accentClassName,
}: HubCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-white/20 bg-card/80 p-8 shadow-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <div
        className={cn(
          "pointer-events-none absolute -top-12 -right-12 size-40 rounded-full opacity-40 blur-3xl transition-opacity group-hover:opacity-60",
          accentClassName,
        )}
      />
      <div
        className={cn(
          "flex size-14 items-center justify-center rounded-2xl text-white shadow-lg",
          accentClassName,
        )}
      >
        <Icon className="size-7" strokeWidth={1.75} />
      </div>
      <div className="relative z-10 space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <span className="inline-flex items-center gap-1 pt-2 text-sm font-medium text-foreground/80 transition-colors group-hover:text-foreground">
          Explore
          <span
            aria-hidden
            className="transition-transform group-hover:translate-x-0.5"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
