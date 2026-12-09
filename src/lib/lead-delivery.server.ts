import type { z } from "zod";
import type { leadSchema, utmKeys } from "./lead";

type Lead = z.infer<typeof leadSchema>;
type Utms = Partial<Record<(typeof utmKeys)[number], string>>;

export async function deliverLead(lead: Lead, utms: Utms, now = new Date()) {
  const webhook = process.env["ONLIS_MAKE_WEBHOOK_URL"]?.trim();
  if (!webhook || !URL.canParse(webhook) || new URL(webhook).protocol !== "https:") {
    console.error("Onlis lead delivery: missing or invalid ONLIS_MAKE_WEBHOOK_URL");
    return { ok: false as const, reason: "configuration" as const };
  }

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
    if (response.ok) return { ok: true as const };
    console.error("Onlis lead delivery: webhook rejected the request", response.status);
    return { ok: false as const, reason: "webhook" as const };
  } catch {
    console.error("Onlis lead delivery: webhook request failed or timed out");
    return { ok: false as const, reason: "webhook" as const };
  }
}
