import Link from "next/link";
import { ChevronRight, Ticket } from "lucide-react";
import { formatPrice } from "@/utils/products/format";
import type { ProductDto } from "@/types/product";
import { cn } from "@/utils";

const accentByCategory: Record<string, string> = {
  admission: "from-violet-500/20 to-fuchsia-500/10",
  pass: "from-amber-500/20 to-orange-500/10",
  hotel: "from-sky-500/20 to-blue-500/10",
  coaster: "from-rose-500/20 to-red-500/10",
  cruise: "from-teal-500/20 to-emerald-500/10",
  plush: "from-pink-500/20 to-rose-500/10",
};

function accentForProduct(id: string): string {
  if (id.includes("hotel")) return accentByCategory.hotel;
  if (id.includes("pass") || id.includes("admission")) {
    return id.includes("annual")
      ? accentByCategory.pass
      : accentByCategory.admission;
  }
  if (id.includes("coaster")) return accentByCategory.coaster;
  if (id.includes("cruise")) return accentByCategory.cruise;
  if (id.includes("plush")) return accentByCategory.plush;
  return accentByCategory.admission;
}

type ProductCardProps = {
  product: ProductDto;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-300/50 hover:shadow-lg dark:hover:border-violet-500/30"
    >
      <div
        className={cn(
          "flex items-center justify-between bg-gradient-to-br px-5 py-6",
          accentForProduct(product.id),
        )}
      >
        <div className="flex size-11 items-center justify-center rounded-xl bg-background/80 shadow-sm">
          <Ticket className="size-5 text-violet-600 dark:text-violet-400" />
        </div>
        <span className="rounded-full bg-background/90 px-3 py-1 text-sm font-semibold text-foreground shadow-sm">
          {formatPrice(product.price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h2 className="text-lg font-semibold tracking-tight text-foreground group-hover:text-violet-700 dark:group-hover:text-violet-300">
          {product.name}
        </h2>
        {product.description ? (
          <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        ) : null}
        <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-violet-600 dark:text-violet-400">
          View details
          <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
