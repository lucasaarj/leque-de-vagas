
"use server";

import { updateTag } from "next/cache";
import { arquivarVaga, buscarVaga } from "@/lib/api";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { usuarioAtual } from "@/lib/sessao";
import { podeArquivar } from "@/lib/permissoes";
import type { Estado } from "@/lib/tipos";

export async function apagar(
  id: string,
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  void estadoAnterior;
  void dados;
  const analise = EsquemaDeArquivar.safeParse({ id });
  const quem = await usuarioAtual();

  if (!analise.success || !quem) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: "Não foi possível apagar esta vaga.",
    };
  }

  // A chamada à API e a confirmação de propriedade serão integradas
  // quando o colega disponibilizar o endpoint de exclusão.

  return {
    ok: false,
    erros: {},
    valores: {},
    mensagem: "Exclusão aguardando integração com a API.",
  };
}

export async function arquivar(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse(
    Object.fromEntries(dados),
  );
  if (!analise.success) return;

  const quem = await usuarioAtual();
  const existente = await buscarVaga(analise.data.id);
  if (!existente || existente.arquivada || !podeArquivar(quem, existente)) return;

  const gravou = await arquivarVaga(existente.id);
  if (!gravou.ok) return;
  updateTag("vagas");
}
