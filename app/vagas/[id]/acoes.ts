"use server";

import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { buscarVaga, guardarCandidatura } from "@/lib/api";
import type { Estado } from "@/lib/tipos";

export async function enviarCandidatura(
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = valoresDe(dados);
  valores.habilidades = dados.getAll("habilidades").map(String).join(",");

  const analise = EsquemaDaCandidatura.safeParse({
    ...Object.fromEntries(dados),
    habilidades: dados.getAll("habilidades"),
  });
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const vaga = await buscarVaga(analise.data.vagaId);
  if (!vaga) {
    return { ok: false, erros: {}, valores, mensagem: "Essa vaga não existe mais." };
  }

  guardarCandidatura({
    ...analise.data,
    id: crypto.randomUUID(),
    enviadaEm: new Date().toISOString(),
  });

  // Nenhum revalidate aqui: nenhuma tela pública mostra candidatura. Sim,
  // isto é de propósito — revalidar "por garantia" é jogar fora cache que
  // ninguém pediu para jogar.
  return { ok: true, erros: {}, valores: {}, mensagem: "Candidatura enviada!" };
}