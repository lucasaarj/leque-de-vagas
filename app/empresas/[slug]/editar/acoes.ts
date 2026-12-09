"use server";

import { revalidatePath } from "next/cache";
import { EsquemaDaEmpresa } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { buscarEmpresa, guardarEmpresa } from "@/lib/api";
import type { Estado } from "@/lib/tipos";

// O slug NÃO vem do formulário: ele é preso à ação com .bind() lá no
// componente. Assim ele chega como primeiro argumento, antes do estado —
// e não como um campo que alguém pode trocar no POST.
export async function salvarEmpresa(
  slug: string,
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = valoresDe(dados);

  const analise = EsquemaDaEmpresa.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const atual = await buscarEmpresa(slug);
  if (!atual) {
    // Falha que não é de campo nenhum: vai na `mensagem`, não em `erros`.
    return { ok: false, erros: {}, valores, mensagem: "Empresa não encontrada." };
  }

  guardarEmpresa({ ...atual, ...analise.data });

  // DUAS rotas mostram este dado. Revalidar só a página de detalhe deixa
  // a listagem com o nome velho — e é o tipo de bug que ninguém vê
  // testando só a tela em que estava trabalhando.
  revalidatePath(`/empresas/${slug}`);
  revalidatePath("/empresas");

  // SEM redirect: a pessoa continua editando. Redirecionar depois de um
  // "salvar" tira ela de onde estava e faz perder o lugar.
  return { ok: true, erros: {}, valores, mensagem: "Perfil atualizado." };
}