import { MessageCircle, ShoppingBag } from "lucide-react";
import { HubCard } from "@/components/home/hub-card";

export function HomeHub() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_oklch(0.88_0.12_280_/_0.35),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_oklch(0.9_0.1_45_/_0.3),_transparent_50%)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-3xl space-y-10 text-center">
        <div className="space-y-3">
          <p className="text-sm font-medium tracking-widest text-violet-600 uppercase dark:text-violet-400">
            WonderWorld
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Where wonder comes to life
          </h1>
          <p className="mx-auto max-w-lg text-base text-muted-foreground">
            Browse park products and guest reviews, or chat with our assistant
            for tickets, rides, and planning help.
          </p>
        </div>

        <div className="grid gap-6 text-left sm:grid-cols-2">
          <HubCard
            href="/products"
            title="Products"
            description="Tickets, passes, hotel stays, and souvenirs—see what guests are saying."
            icon={ShoppingBag}
            accentClassName="bg-gradient-to-br from-violet-500 to-fuchsia-600"
          />
          <HubCard
            href="/chat"
            title="Park Assistant"
            description="Ask about hours, attractions, pricing, and plan your perfect park day."
            icon={MessageCircle}
            accentClassName="bg-gradient-to-br from-amber-500 to-orange-600"
          />
        </div>
      </div>
    </main>
  );
}
