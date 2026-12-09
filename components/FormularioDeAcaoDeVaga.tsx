"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";
import type { Estado } from "@/lib/tipos";

type Props = {
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
  id: string;
  texto: string;
  enviando: string;
  variante?: "primario" | "secundario" | "perigo";
};

export default function FormularioDeAcaoDeVaga({
  acao,
  id,
  texto,
  enviando,
  variante,
}: Props) {
  const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);

  return (
    <form action={acaoDoForm} className="grid gap-2">
      <input type="hidden" name="id" value={id} />
      <BotaoDeEnviar variante={variante} enviando={enviando}>
        {texto}
      </BotaoDeEnviar>
      {estado.mensagem && (
        <p role={estado.ok ? "status" : "alert"} className={estado.ok ? "m-0 text-sm text-sucesso" : "m-0 text-sm text-erro"}>
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
