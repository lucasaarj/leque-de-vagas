import { z } from "zod";
import { HABILIDADES } from "@/lib/tipos";

// ─── FRENTE 1 ──────────────────────────────────────────────────────────
export const EsquemaDaVaga = z.object({
  titulo:      z.string().trim().min(5, "O título precisa de pelo menos 5 letras.").max(120, "O título passou de 120 caracteres."),
  area:        z.string().min(1, "Escolha a área."),
  senioridade: z.string().min(1, "Escolha a senioridade."),
  local:       z.string().min(1, "Diga onde é: remoto, híbrido ou a cidade."),
  descricao:   z.string()
                .min(80, "Descreva a vaga em pelo menos 80 caracteres.")
                .max(2000, "Passou de 2000 caracteres."),

  // O CHECKBOX. Desmarcado, a chave NÃO CHEGA — não vem `false`, não vem
  // string vazia: não vem nada. Marcado, vale o texto "on". Por isso o
  // par .optional() + .transform(), e não z.boolean().
  aceitaIniciante: z.literal("on").optional().transform((v) => v === "on"),
});

// ─── FRENTE 2 ──────────────────────────────────────────────────────────
// Repare no que NÃO está aqui: o slug. Ele é a chave que liga vaga e
// empresa; deixá-lo editável quebra a listagem da empresa em silêncio.
// Campo que não pode mudar não entra no esquema — assim, se alguém mandar
// um slug no POST, ele é simplesmente ignorado.
export const EsquemaDaEmpresa = z.object({
  nome:  z.string().min(2, "O nome não pode ficar em branco."),
  sobre: z.string()
          .min(40, "Conte um pouco mais: pelo menos 40 caracteres.")
          .max(600, "Passou de 600 caracteres."),
  site:  z.string().url("Precisa ser um endereço completo, com https://."),
});

// ─── FRENTE 3 ──────────────────────────────────────────────────────────
export const EsquemaDaCandidatura = z.object({
  vagaId: z.string().min(1),
  habilidades: z.array(z.enum(HABILIDADES))
    .min(1, "Escolha ao menos uma habilidade."),
});

export const EsquemaDoLogin = z.object({
  email: z.email("Esse e-mail não parece válido.").trim().toLowerCase(),
  senha: z.string().min(1, "Digite a senha."),
});

export const EsquemaDoCadastro = z.object({
  nome: z.string().trim().min(3, "Diga seu nome completo."),
  email: z.email("Esse e-mail não parece válido.").trim().toLowerCase(),
  senha: z.string().min(8, "A senha precisa ter pelo menos 8 caracteres.").max(72, "A senha passou de 72 caracteres."),
});

// ─── FRENTE 4 ──────────────────────────────────────────────────────────
// Uma ação que recebe UM campo também valida. Um id vazio ou inventado
// chega igual pelo POST, e é o mesmo caminho de qualquer outro dado.
export const EsquemaDeArquivar = z.object({
  id: z.string().min(1, "Vaga não informada."),
});
