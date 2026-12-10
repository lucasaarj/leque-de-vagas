import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import BotaoDeApagar from "@/components/BotaoDeApagar";
import FormularioDeVaga from "@/components/FormularioDeVaga";
import { buscarVaga } from "@/lib/api";
import { podeEditarVaga } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import { apagar, editarVaga } from "./acoes";

export const metadata: Metadata = { title: "Editar vaga · Leque de Vagas" };

export default async function EditarVaga({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);
  if (!quem) redirect("/entrar");
  if (!vaga) notFound();
  if (!podeEditarVaga(quem, vaga)) {
    return <section><h1>Editar vaga</h1><p>Só quem publicou esta vaga pode editar.</p></section>;
  }

  return (
    <section className="grid max-w-2xl gap-5">
      <div>
        <h1>Editar a vaga</h1>
        <p>Publicada pela <strong>{vaga.empresa}</strong>.</p>
      </div>
      <FormularioDeVaga
        acao={editarVaga.bind(null, vaga.id)}
        vaga={vaga}
        botao="Salvar alterações"
        enviando="Salvando…"
      />
      <div className="grid gap-2">
        <h2>Apagar vaga</h2>
        <p>A vaga e as candidaturas dela serão apagadas. Se ela apenas fechou, arquive pelo painel.</p>
        <BotaoDeApagar
          acao={apagar.bind(null, vaga.id)}
          pergunta={`Apagar "${vaga.titulo}"? As candidaturas dela vão junto.`}
          enviando="Apagando…"
        >
          Apagar a vaga
        </BotaoDeApagar>
      </div>
    </section>
  );
}
