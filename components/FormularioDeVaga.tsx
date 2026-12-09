"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import Campo from "@/components/ui/Campo";
import CampoTexto from "@/components/ui/CampoTexto";
import { ESTADO_INICIAL, type Estado, type Vaga } from "@/lib/tipos";

const AREAS = ["Front-end", "Back-end", "Dados", "Mobile", "QA", "Design", "Suporte", "Tecnologia", "Produto", "Infraestrutura", "Gestão"];
const SENIORIDADES = ["Estágio", "Júnior", "Pleno", "Sênior"];

type Props = {
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
  vaga?: Vaga;
  botao: string;
  enviando: string;
};

export default function FormularioDeVaga({ acao, vaga, botao, enviando }: Props) {
  const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);
  const valores = estado === ESTADO_INICIAL ? valoresDa(vaga) : estado.valores;

  return (
    <form action={acaoDoForm} className="grid max-w-2xl gap-4" noValidate key={JSON.stringify(valores)}>
      <Campo rotulo="Título" name="titulo" defaultValue={valores.titulo} erro={estado.erros.titulo} />

      <div className="grid gap-1">
        <label htmlFor="area" className="text-sm text-suave">Área</label>
        <select id="area" name="area" defaultValue={valores.area ?? ""} aria-invalid={estado.erros.area ? true : undefined} aria-describedby={estado.erros.area ? "area-erro" : undefined} className="aria-[invalid=true]:border-erro">
          <option value="">Escolha uma área</option>
          {AREAS.map((area) => <option key={area}>{area}</option>)}
        </select>
        {estado.erros.area && <p id="area-erro" className="m-0 text-sm text-erro">{estado.erros.area}</p>}
      </div>

      <div className="grid gap-1">
        <label htmlFor="senioridade" className="text-sm text-suave">Senioridade</label>
        <select id="senioridade" name="senioridade" defaultValue={valores.senioridade ?? ""} aria-invalid={estado.erros.senioridade ? true : undefined} aria-describedby={estado.erros.senioridade ? "senioridade-erro" : undefined} className="aria-[invalid=true]:border-erro">
          <option value="">Escolha uma senioridade</option>
          {SENIORIDADES.map((senioridade) => <option key={senioridade}>{senioridade}</option>)}
        </select>
        {estado.erros.senioridade && <p id="senioridade-erro" className="m-0 text-sm text-erro">{estado.erros.senioridade}</p>}
      </div>

      <Campo rotulo="Local" name="local" defaultValue={valores.local} erro={estado.erros.local} />
      <CampoTexto rotulo="Descrição" name="descricao" rows={6} defaultValue={valores.descricao} erro={estado.erros.descricao} />
      <label className="flex items-center gap-2 text-sm text-suave">
        <input type="checkbox" name="aceitaIniciante" defaultChecked={valores.aceitaIniciante === "on"} className="size-4 accent-foco" />
        Aceita quem está começando
      </label>
      <BotaoDeEnviar enviando={enviando}>{botao}</BotaoDeEnviar>
      {estado.mensagem && <p role="alert" className="m-0 text-sm text-erro">{estado.mensagem}</p>}
    </form>
  );
}

function valoresDa(vaga?: Vaga): Record<string, string> {
  if (!vaga) return {};
  return {
    titulo: vaga.titulo,
    area: vaga.area,
    senioridade: vaga.senioridade,
    local: vaga.local,
    descricao: vaga.descricao,
    ...(vaga.aceitaIniciante ? { aceitaIniciante: "on" } : {}),
  };
}
