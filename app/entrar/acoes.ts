"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { EsquemaDoLogin } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";

export async function entrar(_anterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);
  delete valores.senha;
  const parsed = EsquemaDoLogin.safeParse(Object.fromEntries(dados));
  if (!parsed.success) return { ok: false, erros: porCampo(parsed.error), valores };

  try {
    await signIn("credentials", { ...parsed.data, redirectTo: "/painel" });
  } catch (error) {
    if (error instanceof AuthError) {
      return { ok: false, erros: {}, valores, mensagem: "E-mail ou senha não conferem." };
    }
    throw error;
  }
  return { ok: false, erros: {}, valores };
}
