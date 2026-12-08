import { z } from "zod";

export const difficulties = ["Comissões", "Contratos/reajustes", "Notas fiscais", "Fluxo de caixa", "Controle de horas"] as const;

export const leadSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100),
  whatsapp: z.string().trim().regex(/^[\d\s()+-]{10,20}$/, "WhatsApp inválido"),
  email: z.string().trim().email("E-mail inválido").max(255),
  dificuldade: z.string().refine((value) => difficulties.some((option) => option === value), "Selecione uma opção"),
  empresa: z.string().trim().min(2, "Informe o @ da sua empresa").max(100),
});

export const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id"] as const;
