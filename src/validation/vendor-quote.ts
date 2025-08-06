import { z } from "zod";

export const vendorQuoteZod = z.object({
  id: z.string().optional(),
  vendorName: z.string().optional(),
  comment: z.string().optional(),
  service: z.array(
    z.object({
      id: z.string().optional(),
      serviceName: z.string().optional(),
      rating: z.coerce.number().optional(),
      comment: z.string().optional(),
    })
  ),
});
