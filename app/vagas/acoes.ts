"use server";

import { updateTag } from "next/cache";
import { arquivarVaga, buscarVaga, desarquivarVaga } from "@/lib/api";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { usuarioAtual } from "@/lib/sessao";
import { podeArquivar } from "@/lib/permissoes";
import type { Estado } from "@/lib/tipos";

export async function arquivar(_anterior: Estado, dados: FormData): Promise<Estado> {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Não foi possível identificar a vaga." };
  }

  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(analise.data.id)]);
  if (!vaga) return { ok: false, erros: {}, valores: {}, mensagem: "Esta vaga não existe mais." };
  if (!podeArquivar(quem, vaga)) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Só quem publicou esta vaga pode arquivar." };
  }
  if (vaga.arquivada) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Esta vaga já está arquivada." };
  }

  const gravou = await arquivarVaga(vaga.id);
  if (!gravou.ok) return { ok: false, erros: gravou.erros, valores: {}, mensagem: gravou.mensagem };
  updateTag("vagas");
  return { ok: true, erros: {}, valores: {}, mensagem: "Vaga arquivada." };
}

export async function desarquivar(_anterior: Estado, dados: FormData): Promise<Estado> {
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Não foi possível identificar a vaga." };
  }

  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(analise.data.id)]);
  if (!vaga) return { ok: false, erros: {}, valores: {}, mensagem: "Esta vaga não existe mais." };
  if (!podeArquivar(quem, vaga)) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Só quem publicou esta vaga pode desarquivar." };
  }
  if (!vaga.arquivada) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Esta vaga já está aberta." };
  }

  const gravou = await desarquivarVaga(vaga.id);
  if (!gravou.ok) return { ok: false, erros: gravou.erros, valores: {}, mensagem: gravou.mensagem };
  updateTag("vagas");
  return { ok: true, erros: {}, valores: {}, mensagem: "Vaga desarquivada." };
}
