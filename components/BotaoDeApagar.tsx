
"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";
import type { Estado } from "@/lib/tipos";

type Props = {
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
  pergunta: string;
  enviando?: string;
  children: React.ReactNode;
};

export default function BotaoDeApagar({
  acao,
  pergunta,
  enviando = "Apagando…",
  children,
}: Props) {
  const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);

  return (
    <form
      action={acaoDoForm}
      onSubmit={(evento) => {
        if (!window.confirm(pergunta)) evento.preventDefault();
      }}
      className="grid gap-2"
    >
      <BotaoDeEnviar variante="perigo" enviando={enviando}>
        {children}
      </BotaoDeEnviar>

      {estado.mensagem && (
        <p role="alert" className="text-sm text-erro">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
