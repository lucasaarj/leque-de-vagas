import BotaoDeApagar from "@/components/BotaoDeApagar";
import FormularioDeAcaoDeVaga from "@/components/FormularioDeAcaoDeVaga";
import { arquivar, desarquivar } from "../vagas/acoes";
import { apagar as apagarVagaDefinitivamente } from "@/app/vagas/[id]/editar/acoes";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { listarArquivadasDoAutor, listarCandidaturasDe, listarVagasDoAutor, buscarEmpresa } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { apagarConta, desistir, sair } from "./acoes";

export const metadata: Metadata = { title: "Minha área · Leque de Vagas" };

export default async function Painel() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/entrar");
  return (
    <section>
      <h1>Olá, {quem.nome}</h1>
      {quem.papel === "empresa" ? <PainelDaEmpresa quem={quem} /> : <PainelDaCandidata quem={quem} />}
      <form action={sair}><BotaoDeEnviar enviando="Saindo…">Sair</BotaoDeEnviar></form>
      <div className="grid max-w-md gap-2">
        <h2>Apagar conta</h2>
        <p>A conta e as candidaturas serão apagadas. Esta ação não pode ser desfeita.</p>
        <BotaoDeApagar acao={apagarConta} pergunta="Apagar a sua conta? As suas candidaturas vão junto." enviando="Apagando…">
          Apagar a minha conta
        </BotaoDeApagar>
      </div>
    </section>
  );
}

async function PainelDaEmpresa({ quem }: { quem: NonNullable<Awaited<ReturnType<typeof usuarioAtual>>> }) {
  const [empresa, vagas, arquivadas] = await Promise.all([
    quem.empresaSlug ? buscarEmpresa(quem.empresaSlug) : undefined,
    listarVagasDoAutor(quem.id),
    listarArquivadasDoAutor(quem.id),
  ]);
  return (
    <>
      <p className="text-sm text-suave">Você publica pela {empresa?.nome ?? quem.empresaSlug}. {quem.empresaSlug && <Link href={`/empresas/${quem.empresaSlug}/editar`}>Editar perfil</Link>}</p>
      <h2>Suas vagas</h2>
      {vagas.length === 0 ? <p>Nenhuma vaga publicada por você. <Link href="/vagas/nova">Publicar a primeira</Link></p> : (
        <ul className="grid list-none gap-3 p-0">
          {vagas.map((vaga) => (
            <li
              key={vaga.id}
              className="grid gap-3 rounded-xl border border-borda bg-superficie p-4 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Link href={`/vagas/${vaga.id}`}>{vaga.titulo}</Link>
              <Link href={`/vagas/${vaga.id}/editar`} className="text-sm underline">Editar</Link>
            </div>

            <div className="flex flex-wrap gap-2">
                <FormularioDeAcaoDeVaga
                  acao={arquivar}
                  id={vaga.id}
                  texto="Arquivar"
                  enviando="Arquivando…"
                  variante="perigo"
                />


                <BotaoDeApagar
                  acao={apagarVagaDefinitivamente.bind(null, vaga.id)}
                  pergunta={`Apagar "${vaga.titulo}"? As candidaturas dela vão junto.`}
                  enviando="Apagando…"
                >
                  Apagar
                </BotaoDeApagar>
              </div>
            </li>
  
          ))}
        </ul>
      )}
      {arquivadas.length > 0 && (
        <section className="mt-6">
          <h2>Arquivadas</h2>
          <ul className="grid list-none gap-3 p-0">
            {arquivadas.map((vaga) => (
              <li key={vaga.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-borda bg-superficie p-4">
                <span>{vaga.titulo}</span>
                <FormularioDeAcaoDeVaga
                  acao={desarquivar}
                  id={vaga.id}
                  texto="Desarquivar"
                  enviando="Desarquivando…"
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

async function PainelDaCandidata({ quem }: { quem: NonNullable<Awaited<ReturnType<typeof usuarioAtual>>> }) {
  const candidaturas = await listarCandidaturasDe(quem.id);
  return (
    <>
      <h2>Suas candidaturas</h2>
      {candidaturas.length === 0 ? <p>Nenhuma ainda. <Link href="/vagas">Ver as vagas</Link></p> : (
        <ul className="grid list-none gap-3 p-0">
          {candidaturas.map((candidatura) => (
            <li key={candidatura.id} className="grid gap-3 rounded-xl border border-borda bg-superficie p-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <Link href={`/vagas/${candidatura.vaga.id}`}>{candidatura.vaga.titulo}<span className="mt-1 block text-sm text-suave">{candidatura.vaga.empresa} · enviada em {new Date(candidatura.enviadaEm).toLocaleDateString("pt-BR")}</span></Link>
              <BotaoDeApagar
                acao={desistir.bind(null, candidatura.id)}
                pergunta={`Desistir da candidatura a "${candidatura.vaga.titulo}"?`}
                enviando="Desistindo…"
              >
                Desistir
              </BotaoDeApagar>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
