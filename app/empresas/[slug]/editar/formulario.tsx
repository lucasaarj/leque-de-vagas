"use client";

import { useActionState } from "react";
import { salvarEmpresa } from "../acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";
import type { Empresa } from "@/lib/tipos";
import Campo from "@/components/ui/Campo";
import CampoTexto from "@/components/ui/CampoTexto";

export default function FormularioDaEmpresa({ empresa }: { empresa: Empresa }) {
  // .bind prende o slug como PRIMEIRO argumento da ação. Ele viaja
  // junto, mas não como campo do formulário — então não dá para trocá-lo
  // mexendo no HTML da página.
  const acaoComSlug = salvarEmpresa.bind(null, empresa.slug);

  const [estado, acaoDoForm] = useActionState(acaoComSlug, ESTADO_INICIAL);

  return (
    <form action={acaoDoForm} className="grid max-w-2xl gap-4" noValidate key={JSON.stringify(estado.valores)}>
      {/* O ?? garante que o primeiro carregamento mostre o valor atual, e
          uma recusa devolva o que a pessoa tinha acabado de digitar. */}
      <Campo rotulo="Nome" name="nome" defaultValue={estado.valores.nome ?? empresa.nome} erro={estado.erros.nome} />
      <CampoTexto rotulo="Sobre" name="sobre" rows={5} defaultValue={estado.valores.sobre ?? empresa.sobre} erro={estado.erros.sobre} />
      <Campo rotulo="Site" name="site" type="url" defaultValue={estado.valores.site ?? empresa.site} erro={estado.erros.site} />

      <BotaoDeEnviar enviando="Salvando…">Salvar</BotaoDeEnviar>

      {/* O recado geral. role="status" faz o leitor de tela anunciar a
          mudança — quem não está olhando a tela precisa saber que salvou. */}
      {estado.mensagem && (
        <p role={estado.ok ? "status" : "alert"} className={estado.ok ? "m-0 rounded-lg border border-sucesso bg-sucesso-fundo p-3 text-sucesso" : "m-0 text-sm text-erro"}>{estado.mensagem}</p>
      )}
    </form>
  );
}
