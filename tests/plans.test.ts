import { describe, expect, it } from "vitest";
import { ContactSchema } from "../lib/contact";
import { PLANS, formatPrice, getPlan } from "../lib/plans";

describe("plans", () => {
  it("has unique ids and positive prices", () => {
    expect(new Set(PLANS.map((p) => p.id)).size).toBe(PLANS.length);
    expect(PLANS.every((p) => Number.isInteger(p.price) && p.price > 0)).toBe(true);
  });

  it("looks plans up by id and rejects anything else", () => {
    expect(getPlan("pro")?.price).toBe(4900);
    expect(getPlan("free")).toBeUndefined();
    expect(getPlan({ id: "pro" })).toBeUndefined();
  });

  it("formats cents as dollars", () => {
    expect(formatPrice(4900)).toBe("$49");
  });
});

describe("contact form validation", () => {
  const valid = { name: "Anna", email: "anna@example.com", message: "I have a question about the Team plan." };

  it("accepts a valid message", () => {
    expect(ContactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a bad email and a short message", () => {
    expect(ContactSchema.safeParse({ ...valid, email: "anna" }).success).toBe(false);
    expect(ContactSchema.safeParse({ ...valid, message: "hi" }).success).toBe(false);
  });

  it("rejects bots that fill the honeypot", () => {
    expect(ContactSchema.safeParse({ ...valid, website: "http://spam.example" }).success).toBe(false);
  });
});
