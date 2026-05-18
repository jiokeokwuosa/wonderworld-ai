"use client";

import { Button } from "@/components/ui/button";
import { useCallback, useEffect, useState } from "react";

type HealthResponse = {
  ok: boolean;
  database: string;
  message?: string;
};

export default function Home() {
  const [data, setData] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchHealth = useCallback((signal?: AbortSignal) => {
    setLoading(true);
    setError(null);

    return fetch("/api/health", { signal })
      .then(async (res) => {
        const body = (await res.json()) as HealthResponse;
        if (!res.ok) {
          throw new Error(body.message ?? res.statusText);
        }
        return body;
      })
      .then(setData)
      .catch((e: unknown) => {
        if (e instanceof Error && e.name === "AbortError") return;
        setError(e instanceof Error ? e.message : "Request failed");
        setData(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const id = window.setTimeout(() => {
      void fetchHealth(controller.signal);
    }, 0);
    return () => {
      window.clearTimeout(id);
      controller.abort();
    };
  }, [fetchHealth]);

  const handleRefresh = () => {
    void fetchHealth();
  };

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-4 p-8">
      <h1 className="text-2xl font-semibold tracking-tight">Hello World</h1>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" onClick={handleRefresh} disabled={loading}>
          {loading ? "Checking…" : "Refresh health"}
        </Button>
      </div>
      <section className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="mb-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          GET /api/health
        </h2>
        {loading && <p className="text-sm text-zinc-500">Loading…</p>}
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
        {data && (
          <pre className="overflow-x-auto text-sm text-zinc-800 dark:text-zinc-200">
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
      </section>
    </div>
  );
}
