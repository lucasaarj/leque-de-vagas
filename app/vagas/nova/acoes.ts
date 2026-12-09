"use server";   // PRIMEIRA linha do arquivo. Antes de qualquer import.

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { EsquemaDaVaga } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { guardarVaga } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podePublicar } from "@/lib/permissoes";
import type { Estado } from "@/lib/tipos";

// DOIS parâmetros. Com useActionState o Next chama a ação com o estado
// anterior na frente — quem declara só (dados: FormData) recebe o ESTADO
// no lugar do formulário, e todo campo vira undefined sem nenhum erro.
export async function criarVaga(
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = valoresDe(dados);
  const quem = await usuarioAtual();
  if (!podePublicar(quem)) {
    return { ok: false, erros: {}, valores, mensagem: "Só quem publica por uma empresa pode abrir vaga." };
  }

  // 1. DESCONFIE. Primeira instrução da ação, sempre. Nada do que chegou
  //    aqui passou pelo seu formulário: este POST pode ter sido montado
  //    na mão, sem HTML nenhum no meio.
  const analise = EsquemaDaVaga.safeParse(Object.fromEntries(dados));

  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const gravou = await guardarVaga({ ...analise.data, empresaSlug: quem.empresaSlug, autorId: quem.id });
  if (!gravou.ok) return { ok: false, erros: gravou.erros, valores, mensagem: gravou.mensagem };

  updateTag("vagas");

  // 5. SAIA. O redirect é a ÚLTIMA linha, e fora de qualquer try/catch —
  //    ele funciona lançando um erro de controle que o Next intercepta, e
  //    um catch em volta engole o redirecionamento em silêncio.
  redirect("/vagas/" + gravou.dado.id);
}
