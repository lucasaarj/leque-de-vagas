"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { apagarVaga, buscarVaga, trocarVaga } from "@/lib/api";
import { EsquemaDaVaga } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { podeEditarVaga } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

export async function editarVaga(id: string, _anterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);

  if (!vaga) return { ok: false, erros: {}, valores, mensagem: "Esta vaga não existe mais." };
  if (!podeEditarVaga(quem, vaga)) {
    return { ok: false, erros: {}, valores, mensagem: "Só quem publicou esta vaga pode editar." };
  }

  const analise = EsquemaDaVaga.safeParse(Object.fromEntries(dados));
  if (!analise.success) return { ok: false, erros: porCampo(analise.error), valores };

  const gravou = await trocarVaga(vaga.id, { ...analise.data, empresaSlug: vaga.empresaSlug });
  if (!gravou.ok) return { ok: false, erros: gravou.erros, valores, mensagem: gravou.mensagem };

  updateTag("vagas");
  redirect(`/vagas/${vaga.id}`);
}

export async function apagar(id: string, _anterior: Estado): Promise<Estado> {
  void _anterior;
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);
  if (!vaga || !podeEditarVaga(quem, vaga)) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Só quem publicou esta vaga pode apagar." };
  }

  const gravou = await apagarVaga(vaga.id);
  if (!gravou.ok) return { ok: false, erros: {}, valores: {}, mensagem: gravou.mensagem };

  updateTag("vagas");
  updateTag("candidaturas");
  redirect("/painel");
}
