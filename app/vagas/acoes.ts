"use server";

import { updateTag } from "next/cache";
import { arquivarVaga, buscarVaga, desarquivarVaga } from "@/lib/api";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { usuarioAtual } from "@/lib/sessao";
import { podeArquivar } from "@/lib/permissoes";

export async function arquivar(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) return;

  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(analise.data.id)]);
  if (!vaga || vaga.arquivada || !podeArquivar(quem, vaga)) return;

  const gravou = await arquivarVaga(vaga.id);
  if (!gravou.ok) return;
  updateTag("vagas");
}

export async function desarquivar(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) return;

  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(analise.data.id)]);
  if (!vaga || !vaga.arquivada || !podeArquivar(quem, vaga)) return;

  const gravou = await desarquivarVaga(vaga.id);
  if (!gravou.ok) return;
  updateTag("vagas");
}
