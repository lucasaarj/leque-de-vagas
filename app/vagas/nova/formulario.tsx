"use client";   // useActionState é hook: exige cliente

import { useActionState } from "react";   // REACT (era react-dom antes do 19)
import { criarVaga } from "./acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";   // da frente 3
import { ESTADO_INICIAL } from "@/lib/tipos";
import type { Empresa } from "@/lib/tipos";

export default function FormularioDeVaga({ empresas }: { empresas: Empresa[] }) {
  // estado    → o que a ação devolveu (erros, valores, mensagem)
  // acaoDoForm → é ISTO que vai no action=, e não a criarVaga
  // pendente  → true enquanto a ação está rodando
  const [estado, acaoDoForm] = useActionState(criarVaga, ESTADO_INICIAL);

  return (
    <form action={acaoDoForm} className="formulario">
      <label>
        Título
        {/* defaultValue, e NÃO value: com Server Actions o campo volta
            a ser não controlado. `value` sem `onChange` trava o campo. */}
        <input name="titulo" defaultValue={estado.valores.titulo} />
      </label>
      {estado.erros.titulo && <p className="erro">{estado.erros.titulo}</p>}

      <label>
        Empresa
        {/* <select>, e não campo de texto: assim ninguém digita um slug
            que não existe. A validação do passo 2 da ação continua sendo
            necessária — mas agora ela é a rede, não a porta. */}
        <select name="empresaSlug" defaultValue={estado.valores.empresaSlug ?? ""}>
          <option value="">Escolha…</option>
          {empresas.map((e) => (
            <option key={e.slug} value={e.slug}>{e.nome}</option>
          ))}
        </select>
      </label>
      {estado.erros.empresaSlug && <p className="erro">{estado.erros.empresaSlug}</p>}

      <label className="checkbox">
        <input
          type="checkbox"
          name="aceitaIniciante"
          defaultChecked={estado.valores.aceitaIniciante === "on"}
        />
        Aceita quem está começando
      </label>

      <label>
        Área
        <select name="area" defaultValue={estado.valores.area ?? ""}>
          <option value="">Escolha…</option>
          {["Front-end", "Back-end", "Dados", "Mobile", "QA", "Design", "Suporte", "Tecnologia", "Produto", "Infraestrutura", "Gestão"].map((area) => (
            <option key={area} value={area}>{area}</option>
          ))}
        </select>
      </label>
      {estado.erros.area && <p className="erro">{estado.erros.area}</p>}

      <label>
        Senioridade
        <select name="senioridade" defaultValue={estado.valores.senioridade ?? ""}>
          <option value="">Escolha…</option>
          {["Estágio", "Júnior", "Pleno", "Sênior"].map((senioridade) => (
            <option key={senioridade} value={senioridade}>{senioridade}</option>
          ))}
        </select>
      </label>
      {estado.erros.senioridade && <p className="erro">{estado.erros.senioridade}</p>}

      <label>
        Local
        <input name="local" defaultValue={estado.valores.local} />
      </label>
      {estado.erros.local && <p className="erro">{estado.erros.local}</p>}

      <label>
        Descrição
        <textarea name="descricao" defaultValue={estado.valores.descricao} rows={6} />
      </label>
      {estado.erros.descricao && <p className="erro">{estado.erros.descricao}</p>}

      <BotaoDeEnviar>Publicar vaga</BotaoDeEnviar>
    </form>
  );
}