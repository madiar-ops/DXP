import { createServerFn } from "@tanstack/react-start";
import { inquirySchema } from "./inquiry-schema";
export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    // Deliberately public, write-only intake. CSRF middleware, bounded validation,
    // honeypot, and a persisted per-address throttle protect the intake boundary.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 3600000).toISOString();
    const recent = await supabaseAdmin
      .from("insurance_inquiries")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email.toLowerCase())
      .gte("created_at", since);
    if (recent.error) throw new Error("Submission unavailable");
    if ((recent.count ?? 0) >= 5) throw new Error("Too many requests");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("insurance_inquiries").insert({
id,
        kind: data.kind,
        insurance_type: data.insuranceType ?? null,
        name: data.name,
        email: data.email.toLowerCase(),
        phone: data.phone,
        language: data.language,
        details: data.details,
        consent: data.consent,
      });
    if (error) throw new Error("Submission unavailable");
    return { reference: id.slice(0, 8).toUpperCase(), kind: data.kind };
  });
