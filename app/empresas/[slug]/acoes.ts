"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { EsquemaDaEmpresa } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";
import { usuarioAtual } from "@/lib/sessao";
import { podeEditarEmpresa } from "@/lib/permissoes";

export async function salvarEmpresa(
  slug: string,
  anterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = valoresDe(dados);
  const quem = await usuarioAtual();
  if (!podeEditarEmpresa(quem, slug)) {
    return { ok: false, erros: {}, valores, mensagem: "Só quem fala por esta empresa pode editar o perfil." };
  }
  const analise = EsquemaDaEmpresa.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  await prisma.empresa.upsert({
    where: { slug },
    update: analise.data,
    create: { slug, ...analise.data },
  });

  revalidatePath("/empresas/" + slug);
  revalidatePath("/empresas");
  return { ok: true, erros: {}, valores: {}, mensagem: "Perfil atualizado." };
}
