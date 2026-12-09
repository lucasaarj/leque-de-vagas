"use client";

import { useActionState } from "react";
import { criarVaga } from "./acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import Campo from "@/components/ui/Campo";
import CampoTexto from "@/components/ui/CampoTexto";
import { ESTADO_INICIAL } from "@/lib/tipos";

const AREAS = ["Front-end", "Back-end", "Dados", "Mobile", "QA", "Design", "Suporte", "Tecnologia", "Produto", "Infraestrutura", "Gestão"];
const SENIORIDADES = ["Estágio", "Júnior", "Pleno", "Sênior"];

export default function FormularioDeVaga() {
  const [estado, acao] = useActionState(criarVaga, ESTADO_INICIAL);
  return (
    <form action={acao} className="grid max-w-2xl gap-4" noValidate>
      <Campo rotulo="Título" name="titulo" defaultValue={estado.valores.titulo} erro={estado.erros.titulo} />

      <div className="grid gap-1">
        <label htmlFor="area" className="text-sm text-suave">Área</label>
        <select id="area" name="area" defaultValue={estado.valores.area ?? ""} aria-invalid={estado.erros.area ? true : undefined} aria-describedby={estado.erros.area ? "area-erro" : undefined} className="aria-[invalid=true]:border-erro">
          <option value="">Escolha uma área</option>
          {AREAS.map((area) => <option key={area}>{area}</option>)}
        </select>
        {estado.erros.area && <p id="area-erro" className="m-0 text-sm text-erro">{estado.erros.area}</p>}
      </div>

      <div className="grid gap-1">
        <label htmlFor="senioridade" className="text-sm text-suave">Senioridade</label>
        <select id="senioridade" name="senioridade" defaultValue={estado.valores.senioridade ?? ""} aria-invalid={estado.erros.senioridade ? true : undefined} aria-describedby={estado.erros.senioridade ? "senioridade-erro" : undefined} className="aria-[invalid=true]:border-erro">
          <option value="">Escolha uma senioridade</option>
          {SENIORIDADES.map((senioridade) => <option key={senioridade}>{senioridade}</option>)}
        </select>
        {estado.erros.senioridade && <p id="senioridade-erro" className="m-0 text-sm text-erro">{estado.erros.senioridade}</p>}
      </div>

      <Campo rotulo="Local" name="local" defaultValue={estado.valores.local} erro={estado.erros.local} />
      <CampoTexto rotulo="Descrição" name="descricao" rows={6} defaultValue={estado.valores.descricao} erro={estado.erros.descricao} />
      <label className="flex items-center gap-2 text-sm text-suave">
        <input type="checkbox" name="aceitaIniciante" defaultChecked={estado.valores.aceitaIniciante === "on"} className="size-4 accent-foco" />
        Aceita quem está começando
      </label>
      <BotaoDeEnviar enviando="Publicando…">Publicar vaga</BotaoDeEnviar>
      {estado.mensagem && <p role="alert" className="m-0 text-sm text-erro">{estado.mensagem}</p>}
    </form>
  );
}
