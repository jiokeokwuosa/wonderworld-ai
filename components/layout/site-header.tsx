import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/utils";

type SiteHeaderProps = {
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  className?: string;
};

export function SiteHeader({
  title,
  subtitle,
  backHref = "/",
  backLabel = "Home",
  className,
}: SiteHeaderProps) {
  return (
    <header className={cn("space-y-4", className)}>
      <Link
        href={backHref}
        className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {backLabel}
      </Link>
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>
    </header>
  );
}
