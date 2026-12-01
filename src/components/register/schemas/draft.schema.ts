import { z } from "zod";

export const draftSchema = z.object({
  step: z.number(),
  values: z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.string(),
  }),
});
