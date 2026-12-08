import type { z } from "zod";
import type { leadSchema, utmKeys } from "./lead";

type Lead = z.infer<typeof leadSchema>;
type Utms = Partial<Record<(typeof utmKeys)[number], string>>;

export async function deliverLead(lead: Lead, utms: Utms, now = new Date()) {
  const webhook = process.env["ONLIS_MAKE_WEBHOOK_URL"];
  if (!webhook) return { ok: false as const };

  const timeZone = "America/Sao_Paulo";
  const payload = {
    ...lead,
    ...utms,
    data_conversao: new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeZone }).format(now),
    horario_conversao: new Intl.DateTimeFormat("pt-BR", { timeStyle: "medium", hour12: false, timeZone }).format(now),
    convertido_em: now.toISOString(),
    fuso_horario: timeZone,
  };

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "error",
      signal: AbortSignal.timeout(12000),
    });
    return { ok: response.ok };
  } catch {
    return { ok: false as const };
  }
}
