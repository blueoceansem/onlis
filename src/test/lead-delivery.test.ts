import { afterEach, expect, it, vi } from "vitest";
import { deliverLead } from "@/lib/lead-delivery.server";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("envia respostas, UTMs e horário de Brasília em JSON", async () => {
  const webhook = "https://example.com/webhook";
  vi.stubEnv("ONLIS_MAKE_WEBHOOK_URL", webhook);
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 202 }));
  vi.stubGlobal("fetch", fetchMock);
  const lead = { nome: "Maria Teste", email: "maria@example.com", whatsapp: "(11) 99999-9999", empresa: "@teste", dificuldade: "Comissões" };
  const utms = { utm_source: "google" };
  const now = new Date("2026-12-08T01:30:24Z");

  expect(await deliverLead(lead, utms, now)).toEqual({ ok: true });
  expect(fetchMock).toHaveBeenCalledWith(webhook, expect.objectContaining({ method: "POST" }));
  expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
    ...lead, ...utms, data_conversao: "07/12/2026", horario_conversao: "22:30:24",
    convertido_em: now.toISOString(), fuso_horario: "America/Sao_Paulo",
  });
});

it("diferencia configuração ausente de uma rejeição do Make", async () => {
  const lead = { nome: "Maria Teste", email: "maria@example.com", whatsapp: "(11) 99999-9999", empresa: "@teste", dificuldade: "Comissões" };
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 503 }));
  vi.stubGlobal("fetch", fetchMock);
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    vi.stubEnv("ONLIS_MAKE_WEBHOOK_URL", "");
    expect(await deliverLead(lead, {})).toEqual({ ok: false, reason: "configuration" });
    expect(fetchMock).not.toHaveBeenCalled();

    vi.stubEnv("ONLIS_MAKE_WEBHOOK_URL", " https://example.com/webhook ");
    expect(await deliverLead(lead, {})).toEqual({ ok: false, reason: "webhook" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  } finally {
    log.mockRestore();
  }
});
