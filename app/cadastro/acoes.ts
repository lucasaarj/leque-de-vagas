"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { emailJaTemConta, guardarPessoa } from "@/lib/api";
import { EsquemaDoCadastro } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";

export async function cadastrar(_anterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);
  delete valores.senha;
  const parsed = EsquemaDoCadastro.safeParse(Object.fromEntries(dados));
  if (!parsed.success) return { ok: false, erros: porCampo(parsed.error), valores };

  const { nome, email, senha } = parsed.data;
  if (await emailJaTemConta(email)) {
    return { ok: false, erros: { email: "Esse e-mail já tem conta. Entre com ele." }, valores };
  }

  try {
    await guardarPessoa({ nome, email, senhaHash: await bcrypt.hash(senha, 10), papel: "candidata" });
    await signIn("credentials", { email, senha, redirectTo: "/painel" });
  } catch (error) {
    if (error instanceof AuthError) {
      return { ok: false, erros: {}, valores, mensagem: "Não foi possível entrar após o cadastro. Tente entrar." };
    }
    // Também cobre dois cadastros simultâneos: o índice único do banco é a tranca.
    if (error instanceof Error && error.message.includes("Unique constraint")) {
      return { ok: false, erros: { email: "Esse e-mail já tem conta. Entre com ele." }, valores };
    }
    throw error;
  }
  return { ok: false, erros: {}, valores };
}
