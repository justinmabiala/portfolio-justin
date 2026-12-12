import { z } from "zod";

export const projectTypes = ["website", "webapp", "management", "database", "support", "training", "other"] as const;
const oneLine = (min: number, max: number) => z.string().transform((v) => v.replace(/[\r\n\t]+/g, " ").trim()).pipe(z.string().min(min).max(max));

export const contactSchema = z.object({
  full_name: oneLine(2, 100),
  email: z.string().trim().max(150).pipe(z.email()),
  subject: oneLine(3, 150),
  project_type: z.enum(projectTypes),
  budget: oneLine(0, 60),
  message: z.string().trim().min(10).max(3000),
});
export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export function invalidFields(input: unknown): ContactField[] {
  const result = contactSchema.safeParse(input);
  return result.success ? [] : [...new Set(result.error.issues.map((i) => i.path[0] as ContactField))];
}
