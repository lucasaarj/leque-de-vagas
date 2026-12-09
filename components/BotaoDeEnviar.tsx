"use client";

import { useFormStatus } from "react-dom";   // react-DOM. O useActionState é do react.

// A REGRA QUE FAZ ESTE HOOK MENTIR: ele lê o <form> que está ACIMA dele
// na árvore. Chamado no mesmo componente que RENDERIZA o <form>, devolve
// pending: false para sempre — sem erro, sem aviso, sem nada. Por isso
// este arquivo existe: o botão é filho, e é reutilizável de graça.
export default function BotaoDeEnviar({
  children,
  enviando = "Enviando…",
}: {
  children: React.ReactNode;
  enviando?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className="botao" disabled={pending}>
      {pending ? enviando : children}
    </button>
  );
}