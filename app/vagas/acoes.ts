"use server";

import { revalidatePath } from "next/cache";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { buscarVaga, guardarVaga } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export async function arquivar(dados: FormData) {
  // Sim, mesmo com um campo só. Este POST chega igual aos outros, e um
  // id vazio percorreria o resto da função sem ninguém notar.
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) throw new Error("ID de vaga inválido.");

  const existente = await prisma.vaga.findUnique({ where: { id: analise.data.id } });
  if (existente?.arquivada) throw new Error("A vaga não existe ou já foi arquivada.");
  if (!existente) {
    const vaga = await buscarVaga(analise.data.id);
    if (!vaga) throw new Error("A vaga não existe ou já foi arquivada.");
    await guardarVaga(vaga);
  }

  await prisma.vaga.update({
    where: { id: analise.data.id },
    data: { arquivada: true },
  });

  revalidatePath("/vagas");
}