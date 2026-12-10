"use server";

import { updateTag } from "next/cache";
import { apagarCandidatura, apagarPessoa, buscarCandidatura } from "@/lib/api";
import { podeDesistir } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";
import { signOut } from "@/auth";

export async function sair() {
  await signOut({ redirectTo: "/" });
}

export async function apagarConta(estadoAnterior: Estado): Promise<Estado> {
  void estadoAnterior;
  const quem = await usuarioAtual();
  if (!quem) return { ok: false, erros: {}, valores: {}, mensagem: "Entre para apagar sua conta." };

  const gravou = await apagarPessoa(quem.id);
  if (!gravou.ok) return { ok: false, erros: {}, valores: {}, mensagem: gravou.mensagem };

  updateTag("candidaturas");
  return signOut({ redirectTo: "/" }) as Promise<Estado>;
}

export async function desistir(id: string, estadoAnterior: Estado): Promise<Estado> {
  void estadoAnterior;
  const [quem, candidatura] = await Promise.all([usuarioAtual(), buscarCandidatura(id)]);
  if (!candidatura || !podeDesistir(quem, candidatura)) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Só quem se candidatou pode desistir." };
  }

  const gravou = await apagarCandidatura(candidatura.id);
  if (!gravou.ok) return { ok: false, erros: {}, valores: {}, mensagem: gravou.mensagem };

  updateTag("candidaturas");
  return { ok: true, erros: {}, valores: {} };
}
