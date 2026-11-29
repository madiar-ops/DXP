import { describe, it, expect } from "vitest";
import { inquirySchema, insuranceTypes } from "@/lib/inquiry-schema";
import { facts, services } from "@/lib/dxp-content";
const valid = {
  kind: "quote",
  insuranceType: "trucking",
  name: "Test Client",
  email: "test@example.com",
  phone: "2025550123",
  language: "en",
  consent: true,
  details: { state: "Virginia" },
};
describe("DXP insurance rules", () => {
  it("provides all seven requested insurance categories", () => {
    expect(insuranceTypes).toEqual([
      "trucking",
      "owner-operators",
      "small-business",
      "personal-auto",
      "business",
      "life",
      "personal",
    ]);
    expect(services.map((s) => s.slug)).toEqual([...insuranceTypes]);
  });
  it("preserves nationwide service in 50 states", () => expect(facts.states).toBe(50));
  it("preserves 2+ years of experience", () => expect(facts.experience).toBe(2));
  it("preserves a team of 11 professionals", () => expect(facts.professionals).toBe(11));
  it("preserves the six supported languages", () =>
    expect(facts.languages).toEqual([
      "English",
      "Russian",
      "Uzbek",
      "Turkish",
      "Ukrainian",
      "Kazakh",
    ]));
  it("accepts a validated quote", () => expect(inquirySchema.safeParse(valid).success).toBe(true));
  it("requires an insurance type for quotes", () =>
    expect(inquirySchema.safeParse({ ...valid, insuranceType: undefined }).success).toBe(false));
  it("requires valid contact details", () =>
    expect(inquirySchema.safeParse({ ...valid, email: "invalid", phone: "123" }).success).toBe(
      false,
    ));
  it("requires explicit consent", () =>
    expect(inquirySchema.safeParse({ ...valid, consent: false }).success).toBe(false));
  it("requires quote state", () =>
    expect(inquirySchema.safeParse({ ...valid, details: {} }).success).toBe(false));
  it("requires a contact message", () =>
    expect(inquirySchema.safeParse({ ...valid, kind: "contact", details: {} }).success).toBe(
      false,
    ));
  it("supports Russian requests", () =>
    expect(inquirySchema.safeParse({ ...valid, language: "ru" }).success).toBe(true));
  it("rejects unknown request languages", () =>
    expect(inquirySchema.safeParse({ ...valid, language: "fr" }).success).toBe(false));
  it("rejects filled spam traps", () =>
    expect(inquirySchema.safeParse({ ...valid, website: "spam" }).success).toBe(false));
});
