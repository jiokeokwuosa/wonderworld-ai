import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <main className="min-h-dvh bg-background px-4 py-8">
      <div className="mx-auto max-w-lg space-y-6 text-center">
        <SiteHeader
          title="Product not found"
          subtitle="This item may have been removed or the link is incorrect."
          backHref="/products"
          backLabel="All products"
        />
        <Button asChild>
          <Link href="/products">Browse products</Link>
        </Button>
      </div>
    </main>
  );
}
