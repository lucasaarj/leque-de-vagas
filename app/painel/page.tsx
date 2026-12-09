import BotaoDeApagar from "@/components/BotaoDeApagar";
import { apagar, arquivar } from "../vagas/acoes";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { listarCandidaturasDe, listarVagasDoAutor, buscarEmpresa } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { sair } from "./acoes";

export const metadata: Metadata = { title: "Minha área · Leque de Vagas" };

export default async function Painel() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/entrar");
  return (
    <section>
      <h1>Olá, {quem.nome}</h1>
      {quem.papel === "empresa" ? <PainelDaEmpresa quem={quem} /> : <PainelDaCandidata quem={quem} />}
      <form action={sair}><BotaoDeEnviar enviando="Saindo…">Sair</BotaoDeEnviar></form>
    </section>
  );
}

async function PainelDaEmpresa({ quem }: { quem: NonNullable<Awaited<ReturnType<typeof usuarioAtual>>> }) {
  const [empresa, vagas] = await Promise.all([
    quem.empresaSlug ? buscarEmpresa(quem.empresaSlug) : undefined,
    listarVagasDoAutor(quem.id),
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
            <Link href={`/vagas/${vaga.id}`}>{vaga.titulo}</Link>

            <div className="flex flex-wrap gap-2">
                <form action={arquivar}>
                  <input type="hidden" name="id" value={vaga.id} />
                  <BotaoDeEnviar variante="perigo" enviando="Arquivando…">
                    Arquivar
                  </BotaoDeEnviar>
                </form>


                <BotaoDeApagar
                  acao={apagar.bind(null, vaga.id)}
                  pergunta="Tem certeza de que deseja apagar esta vaga? Essa ação não pode ser desfeita."
                  enviando="Apagando…"
                >
                  Apagar
                </BotaoDeApagar>
              </div>
            </li>
  
          ))}
        </ul>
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
            <li key={candidatura.id} className="rounded-xl border border-borda bg-superficie p-4"><Link href={`/vagas/${candidatura.vaga.id}`}>{candidatura.vaga.titulo}<span className="mt-1 block text-sm text-suave">{candidatura.vaga.empresa} · enviada em {new Date(candidatura.enviadaEm).toLocaleDateString("pt-BR")}</span></Link></li>
          ))}
        </ul>
      )}
    </>
  );
}
