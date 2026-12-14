import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Focus Planner — plan less, finish more",
  description: "A weekly planning system for freelancers and small teams. One-time payment, lifetime access.",
  openGraph: { title: "Focus Planner", description: "Plan less. Finish more." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
