import { z } from "zod";

export const difficulties = ["Comissões", "Contratos/reajustes", "Notas fiscais", "Fluxo de caixa", "Controle de horas"] as const;

export function formatWhatsApp(value: string) {
  const digits = value.replace(/\D/g, "");
  const local = digits.startsWith("55") && (value.trimStart().startsWith("+") || digits.length > 11)
    ? digits.slice(2) : digits;
  if (local.length > 11) return value;
  if (local.length <= 2) return local;
  const split = local.length === 11 ? 7 : 6;
  return `(${local.slice(0, 2)}) ${local.slice(2, split)}${local.length > split ? `-${local.slice(split)}` : ""}`;
}

export const leadSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100).transform((value) => value.replace(/\s+/g, " ")),
  whatsapp: z.string().trim().max(30).regex(/^(?:\+55)?[\d()\s-]+$/, "Informe um WhatsApp com DDD").transform(formatWhatsApp).pipe(z.string().regex(/^\([1-9]\d\) \d{4,5}-\d{4}$/, "Informe um WhatsApp com DDD")),
  email: z.string().trim().email("E-mail inválido").max(255),
  dificuldade: z.string().refine((value) => difficulties.some((option) => option === value), "Selecione uma opção"),
  empresa: z.string().trim().min(2, "Informe o @ da sua empresa").max(100),
});

export const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id"] as const;
