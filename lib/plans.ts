export type PlanId = "starter" | "pro" | "team";

export interface Plan {
  id: PlanId;
  name: string;
  /** price in cents, USD */
  price: number;
  description: string;
  features: string[];
  highlighted?: boolean;
}

// Prices live on the server only: the client sends a plan id, never an amount.
export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 1900,
    description: "For individuals getting organised.",
    features: ["Planner templates (PDF + Notion)", "Weekly review checklist", "Lifetime updates"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 4900,
    description: "Everything you need to run your week.",
    features: ["Everything in Starter", "Goal & habit tracker", "30-minute video course", "Priority email support"],
    highlighted: true,
  },
  {
    id: "team",
    name: "Team",
    price: 12900,
    description: "Shared planning for teams up to 10.",
    features: ["Everything in Pro", "Team workspace template", "Onboarding call", "Invoice for your company"],
  },
];

export function getPlan(id: unknown): Plan | undefined {
  return PLANS.find((p) => p.id === id);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    cents / 100,
  );
}
