"use server";

import { updateTag } from "next/cache";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { guardarCandidatura } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeCandidatar } from "@/lib/permissoes";
import type { Estado } from "@/lib/tipos";

export async function enviarCandidatura(anterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);
  valores.habilidades = dados.getAll("habilidades").map(String).join(",");
  const quem = await usuarioAtual();
  if (!podeCandidatar(quem)) {
    return { ok: false, erros: {}, valores, mensagem: "Entre como candidata para se candidatar." };
  }
  const entrada = {
    ...Object.fromEntries(dados),
    habilidades: dados.getAll("habilidades").map(String),
  };
  const analise = EsquemaDaCandidatura.safeParse(entrada);
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const gravou = await guardarCandidatura(analise.data.vagaId, {
    nome: quem.nome,
    email: quem.email,
    habilidades: analise.data.habilidades,
    pessoaId: quem.id,
  });
  if (!gravou.ok) return { ok: false, erros: gravou.erros, valores, mensagem: gravou.mensagem };

  updateTag("candidaturas");
  return { ok: true, erros: {}, valores: {}, mensagem: "Candidatura enviada." };
}
