import type { Metadata } from "next";
import { buscarEmpresa } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podePublicar } from "@/lib/permissoes";
import FormularioDeVaga from "@/components/FormularioDeVaga";
import { criarVaga } from "./acoes";

// A frente 2 ensinou isto na aula 04, e vale aqui também.
export const metadata: Metadata = { title: "Publicar vaga · Leque de Vagas" };

// A página continua Server Component, e continua async: quem busca as
// empresas para o <select> é ela. O cliente recebe a lista pronta —
// exatamente a divisão da aula 03, sem uma linha de novidade.
export default async function PublicarVaga() {
  const quem = await usuarioAtual();
  if (!podePublicar(quem)) {
    return <section><h1>Publicar uma vaga</h1><p>Só uma conta de empresa pode publicar vagas.</p></section>;
  }
  const empresa = await buscarEmpresa(quem.empresaSlug);
  if (!empresa) return <section><h1>Publicar uma vaga</h1><p>Sua empresa não está cadastrada.</p></section>;

  return (
    <section>
      <h1>Publicar uma vaga</h1>
      <p>Publicando pela <strong>{empresa.nome}</strong>.</p>
      <FormularioDeVaga acao={criarVaga} botao="Publicar vaga" enviando="Publicando…" />
    </section>
  );
}
