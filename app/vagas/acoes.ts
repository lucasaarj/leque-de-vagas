"use server";

import { revalidatePath } from "next/cache";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { prisma } from "@/lib/prisma";
import { usuarioAtual } from "@/lib/sessao";
import { podeArquivar } from "@/lib/permissoes";

export async function arquivar(dados: FormData) {
  // Sim, mesmo com um campo só. Este POST chega igual aos outros, e um
  // id vazio percorreria o resto da função sem ninguém notar.
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) return;

  const quem = await usuarioAtual();
  const existente = await prisma.vaga.findUnique({ where: { id: analise.data.id } });
  if (!existente || existente.arquivada || !podeArquivar(quem, existente)) return;

  await prisma.vaga.update({
    where: { id: analise.data.id },
    data: { arquivada: true },
  });

  revalidatePath("/vagas");
  revalidatePath("/painel");
}
