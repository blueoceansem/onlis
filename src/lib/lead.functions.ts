import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { leadSchema, utmKeys } from "./lead";

const utmSchema = z.object(
  Object.fromEntries(utmKeys.map((key) => [key, z.string().max(500).optional()])),
);

export const submitLead = createServerFn({ method: "POST" })
  .validator((input: unknown) => z.object({ lead: leadSchema, utms: utmSchema }).parse(input))
  .handler(async ({ data }) => {
    const { deliverLead } = await import("./lead-delivery.server");
    return deliverLead(data.lead, data.utms);
  });
