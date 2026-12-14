"use client";

import { useState } from "react";
import type { PlanId } from "@/lib/plans";

export function BuyButton({ plan, primary }: { plan: PlanId; primary?: boolean }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function buy() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });
    const data = await res.json();
    if (res.ok && data.url) {
      window.location.href = data.url;
    } else {
      setError(data.error ?? "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <>
      <button className={primary ? "btn primary" : "btn"} onClick={buy} disabled={loading}>
        {loading ? "Redirecting…" : "Buy now"}
      </button>
      {error && <p className="error">{error}</p>}
    </>
  );
}
