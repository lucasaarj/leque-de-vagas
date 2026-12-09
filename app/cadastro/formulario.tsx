"use client";

import Link from "next/link";
import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import Campo from "@/components/ui/Campo";
import { ESTADO_INICIAL } from "@/lib/tipos";
import { cadastrar } from "./acoes";

export default function FormularioDeCadastro() {
  const [estado, acao] = useActionState(cadastrar, ESTADO_INICIAL);
  return (
    <form action={acao} className="grid max-w-md gap-4" noValidate>
      <Campo rotulo="Nome completo" name="nome" autoComplete="name" defaultValue={estado.valores.nome} erro={estado.erros.nome} />
      <Campo rotulo="E-mail" name="email" type="email" autoComplete="email" defaultValue={estado.valores.email} erro={estado.erros.email} />
      <Campo rotulo="Senha" name="senha" type="password" autoComplete="new-password" erro={estado.erros.senha} />
      <BotaoDeEnviar enviando="Criando conta…">Criar conta</BotaoDeEnviar>
      {estado.mensagem && <p role="alert" className="m-0 text-sm text-erro">{estado.mensagem}</p>}
      <p>Já tem conta? <Link href="/entrar">Entre</Link>.</p>
    </form>
  );
}
