"use client";

import Link from "next/link";
import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import Campo from "@/components/ui/Campo";
import { ESTADO_INICIAL } from "@/lib/tipos";
import { entrar } from "./acoes";

export default function FormularioDeEntrada() {
  const [estado, acao] = useActionState(entrar, ESTADO_INICIAL);
  return (
    <form action={acao} className="grid max-w-md gap-4" noValidate>
      <Campo rotulo="E-mail" name="email" type="email" autoComplete="username" defaultValue={estado.valores.email} erro={estado.erros.email} />
      <Campo rotulo="Senha" name="senha" type="password" autoComplete="current-password" erro={estado.erros.senha} />
      <BotaoDeEnviar enviando="Entrando…">Entrar</BotaoDeEnviar>
      {estado.mensagem && <p role="alert" className="m-0 text-sm text-erro">{estado.mensagem}</p>}
      <p>Ainda não tem conta? <Link href="/cadastro">Cadastre-se</Link>.</p>
    </form>
  );
}
