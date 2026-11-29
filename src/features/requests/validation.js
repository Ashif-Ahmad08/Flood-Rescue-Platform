// Zod keeps citizen intake rules together and normalizes Indian phone numbers.
import { z } from "zod";

const requestSchema = z.object({
  name: z.string().trim().min(2, "name").max(60, "name"),
  phone: z.string()
    .trim()
    .transform((value) => value.replace(/[\s()-]/g, ""))
    .refine((value) => /^(?:\+91)?[6-9]\d{9}$/.test(value), "phone"),
  stateId: z.string().trim().min(1, "state"),
  districtId: z.string().trim().min(1, "district"),
  settlementType: z.enum(["city", "town", "village"]),
  settlementName: z.string().trim().min(2, "settlementName").max(100, "settlementName"),
  areaId: z.enum(["naini", "daraganj", "jhunsi", "phaphamau"]).optional(),
  people: z.coerce.number().int().min(1, "people").max(99, "people"),
  details: z.string().trim().min(10, "details").max(240, "details"),
  priority: z.enum(["critical", "high", "medium"]),
});

// Return field-addressable issues so controlled inputs can show their own errors.
export function validateRequest(values) {
  const result = requestSchema.safeParse(values);
  if (result.success) return { data: result.data, errors: {} };

  const errors = {};
  for (const issue of result.error.issues) {
    const field = String(issue.path[0] ?? "form");
    if (!errors[field]) errors[field] = issue.message;
  }
  return { data: null, errors };
}
