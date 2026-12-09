"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { guardarPessoa } from "@/lib/api";
import { EsquemaDoCadastro } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";

export async function cadastrar(_anterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);
  delete valores.senha;
  const parsed = EsquemaDoCadastro.safeParse(Object.fromEntries(dados));
  if (!parsed.success) return { ok: false, erros: porCampo(parsed.error), valores };

  const { nome, email, senha } = parsed.data;
  try {
    const gravou = await guardarPessoa({ nome, email, senha });
    if (!gravou.ok) return { ok: false, erros: gravou.erros, valores, mensagem: gravou.mensagem };
    await signIn("credentials", { email, senha, redirectTo: "/painel" });
  } catch (error) {
    if (error instanceof AuthError) {
      return { ok: false, erros: {}, valores, mensagem: "Não foi possível entrar após o cadastro. Tente entrar." };
    }
    throw error;
  }
  return { ok: false, erros: {}, valores };
}
