import { z } from "zod";
export const insuranceTypes = [
  "trucking",
  "owner-operators",
  "small-business",
  "personal-auto",
  "business",
  "life",
  "personal",
] as const;
export const inquirySchema = z
  .object({
    kind: z.enum(["quote", "contact"]),
    insuranceType: z.enum(insuranceTypes).optional(),
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(254),
    phone: z
      .string()
      .trim()
      .min(7)
      .max(30)
      .refine((v) => v.replace(/\D/g, "").length >= 7),
    language: z.enum(["en", "ru"]),
    consent: z.literal(true),
    website: z.string().max(0).default(""),
    details: z
      .record(
        z.string().max(80),
        z.union([z.string().max(3000), z.array(z.string().max(80)).max(20)]),
      )
      .refine((d) => Object.keys(d).length <= 20),
  })
  .superRefine((value, ctx) => {
    if (value.kind === "quote" && !value.insuranceType)
      ctx.addIssue({ code: "custom", path: ["insuranceType"], message: "Insurance type required" });
    if (value.kind === "quote" && !value.details["state"])
      ctx.addIssue({ code: "custom", path: ["details", "state"], message: "State required" });
    if (value.kind === "contact" && !value.details["message"])
      ctx.addIssue({ code: "custom", path: ["details", "message"], message: "Message required" });
  });
export type InquiryInput = z.input<typeof inquirySchema>;
