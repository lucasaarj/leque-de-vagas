"use server";

import { revalidatePath } from "next/cache";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { buscarVaga, guardarVaga } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import type { Estado } from "@/lib/tipos";

export async function enviarCandidatura(anterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);
  valores.habilidades = dados.getAll("habilidades").map(String).join(",");
  const entrada = {
    ...Object.fromEntries(dados),
    habilidades: dados.getAll("habilidades").map(String),
  };
  const analise = EsquemaDaCandidatura.safeParse(entrada);
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  // A relação OBRIGA a vaga a existir. Sem esta checagem, o Prisma lança —
  // e exceção dentro de action manda a pessoa para o error.tsx. Vaga que
  // não existe é conversa, não falha do sistema.
  const vagaPersistida = await prisma.vaga.findUnique({
    where: { id: analise.data.vagaId },
  });
  const vaga = vagaPersistida?.arquivada
    ? undefined
    : vagaPersistida ?? await buscarVaga(analise.data.vagaId);
  if (!vaga) {
    return { ok: false, erros: { vagaId: "Essa vaga não está mais disponível." }, valores: {} };
  }
  if (!vagaPersistida) await guardarVaga(vaga);

  await prisma.candidatura.create({
    data: {
      nome: analise.data.nome,
      email: analise.data.email,
      vagaId: analise.data.vagaId,
      habilidades: analise.data.habilidades.join(","),
    },
  });

  revalidatePath("/vagas/" + analise.data.vagaId);
  return { ok: true, erros: {}, valores: {}, mensagem: "Candidatura enviada." };
}
