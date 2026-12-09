"use client";

import { useActionState } from "react";
import { enviarCandidatura } from "@/app/vagas/[id]/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL, HABILIDADES } from "@/lib/tipos";
import type { Vaga } from "@/lib/tipos";
import { useId } from "react";

export default function FormularioDeCandidatura({ vaga }: { vaga: Vaga }) {
  const [estado, acaoDoForm] = useActionState(enviarCandidatura, ESTADO_INICIAL);
  const erroId = useId();

  // A tela de sucesso da aula 03 continua existindo. O que mudou é quem
  // a liga: era um useState local, agora é o ok que veio do servidor.
  if (estado.ok) {
    return (
      <div className="rounded-xl border border-sucesso bg-sucesso-fundo p-4 text-sucesso" role="status">
        <h3>Candidatura enviada</h3>
        <p>Sua candidatura para {vaga.empresa} foi registrada.</p>
      </div>
    );
  }

  return (
    <form action={acaoDoForm} className="grid max-w-xl gap-4">
      {/* Campo escondido: a ação precisa saber de QUAL vaga é. Aqui um
          hidden serve — trocá-lo só faz a pessoa se candidatar a outra
          vaga pública, que é uma coisa que ela já podia fazer clicando. */}
      <input type="hidden" name="vagaId" value={vaga.id} />

      <p className="text-sm text-suave">A candidatura será enviada com o nome e o e-mail da sua conta.</p>

      {/* A LISTA. Vários checkboxes com o MESMO name — do outro lado,
          dados.getAll("habilidades"). É a forma que funciona sem JS. */}
      <fieldset aria-invalid={estado.erros.habilidades ? true : undefined} aria-describedby={estado.erros.habilidades ? erroId : undefined}>
        <legend>Habilidades</legend>
        {HABILIDADES.map((h) => (
          <label key={h} className="flex items-center gap-2 text-sm text-suave">
            <input
              type="checkbox"
              name="habilidades"
              value={h}
              defaultChecked={estado.valores.habilidades?.split(",").includes(h)}
              className="size-4 accent-foco"
            />{" "}
            {h}
          </label>
        ))}
      </fieldset>
      {estado.erros.habilidades && <p id={erroId} className="m-0 text-sm text-erro">{estado.erros.habilidades}</p>}
      {estado.mensagem && <p className={estado.ok ? "m-0 text-sm text-sucesso" : "m-0 text-sm text-erro"} role={estado.ok ? "status" : "alert"}>{estado.mensagem}</p>}

      <BotaoDeEnviar>Enviar candidatura</BotaoDeEnviar>
    </form>
  );
}
