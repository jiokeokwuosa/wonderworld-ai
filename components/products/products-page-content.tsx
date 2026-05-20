"use client";

import { ProductGrid } from "@/components/products/product-grid";
import { SiteHeader } from "@/components/layout/site-header";
import { useProductsQuery } from "@/hooks/queries/use-products";

export function ProductsPageContent() {
  const { data: products, isPending, isError, error } = useProductsQuery();

  return (
    <main className="min-h-dvh bg-background px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <SiteHeader
          title="Park products"
          subtitle="Tickets, experiences, stays, and souvenirs from WonderWorld."
        />
        {isPending ? (
          <p className="text-center text-sm text-muted-foreground">
            Loading products…
          </p>
        ) : null}
        {isError ? (
          <p className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error instanceof Error
              ? error.message
              : "Could not load products. Please try again later."}
          </p>
        ) : null}
        {products ? <ProductGrid products={products} /> : null}
      </div>
    </main>
  );
}
