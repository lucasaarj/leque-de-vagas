import { z } from "zod";
import { HABILIDADES } from "@/lib/tipos";

// ─── FRENTE 1 ──────────────────────────────────────────────────────────
export const EsquemaDaVaga = z.object({
  titulo: z.string()
    .min(5, "O título precisa de pelo menos 5 letras.")
    .max(120, "O título não pode passar de 120 caracteres."),
  empresaSlug: z.string().min(1, "Escolha a empresa."),
  area: z.string().min(1, "Escolha a área."),
  senioridade: z.string().min(1, "Escolha a senioridade."),
  local: z.string().min(1, "Diga onde é: remoto, híbrido ou a cidade."),
  descricao: z.string()
    .min(20, "Descreva a vaga em pelo menos 20 caracteres.")
    .max(2000, "Passou de 2000 caracteres."),
  aceitaIniciante: z.literal("on").optional().transform((v) => v === "on"),
});

// ─── FRENTE 2 ──────────────────────────────────────────────────────────
export const EsquemaDaEmpresa = z.object({
  nome: z.string()
    .min(2, "O nome precisa de pelo menos 2 caracteres.")
    .max(80, "O nome não pode passar de 80 caracteres."),
  sobre: z.string()
    .min(20, "Conte um pouco mais: pelo menos 20 caracteres.")
    .max(600, "Passou de 600 caracteres."),
  site: z.string().url("Precisa ser um endereço completo, com https://."),
});

// ─── FRENTE 3 ──────────────────────────────────────────────────────────
export const EsquemaDaCandidatura = z.object({
  vagaId: z.string().min(1),
  nome: z.string()
    .min(3, "Diga o seu nome completo.")
    .max(80, "O nome não pode passar de 80 caracteres."),
  email: z.string().email("Esse e-mail não parece válido."),
  habilidades: z.array(z.string().min(1))
    .min(1, "Escolha ao menos uma habilidade.")
    .max(20, "Informe no máximo 20 habilidades."),
});

// ─── FRENTE 4 ──────────────────────────────────────────────────────────
export const EsquemaDeArquivar = z.object({
  id: z.string().min(1, "Vaga não informada."),
});
