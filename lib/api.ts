import type { Vaga, Empresa } from "@/lib/tipos";
import { prisma } from "@/lib/prisma";

const FONTE = "https://raw.githubusercontent.com/lucasaarj/leque-de-vagas/main/dados";

// ─── LEITURA ───────────────────────────────────────────────────────────
// A função da aula 04 troca de nome e vira privada: ela é só a metade
// "publicada" da lista, e ninguém de fora deveria pedir só ela.
async function buscarVagasPublicadas(): Promise<Vaga[]> {
  const resposta = await fetch(`${FONTE}/vagas.json`, {
    next: { revalidate: 60, tags: ["vagas"] },   // a etiqueta da aula 04
  });
  if (!resposta.ok) throw new Error(`vagas.json respondeu ${resposta.status}`);
  return resposta.json();
}

async function buscarEmpresasPublicadas(): Promise<Empresa[]> {
  const resposta = await fetch(`${FONTE}/empresas.json`, {
    next: { revalidate: 3600, tags: ["empresas"] },
  });
  if (!resposta.ok) throw new Error(`empresas.json respondeu ${resposta.status}`);
  return resposta.json();
}

async function idsVagasPersistidas(): Promise<Set<string>> {
  const vagas = await prisma.vaga.findMany({ select: { id: true } });
  return new Set(vagas.map((vaga) => vaga.id));
}

// O NOME NÃO MUDA. Toda página do projeto chama esta função desde a aula
// 04 — a listagem, o detalhe, o generateStaticParams, os números. Mudar o
// que ela faz por dentro sem mudar a assinatura é exatamente a compra que
// o lib/api.ts fez naquela semana, sendo usada agora.
export async function listarVagas(): Promise<Vaga[]> {
  const [publicadas, criadas, persistidas] = await Promise.all([
    buscarVagasPublicadas(),
    prisma.vaga.findMany({
      where: { arquivada: false },
      orderBy: { criadaEm: "desc" },
    }),
    idsVagasPersistidas(),
  ]);
  return [...criadas, ...publicadas.filter((vaga) => !persistidas.has(vaga.id))];
}

export async function contarVagas(): Promise<number> {
  const [publicadas, criadas, persistidas] = await Promise.all([
    buscarVagasPublicadas(),
    prisma.vaga.count({ where: { arquivada: false } }),
    idsVagasPersistidas(),
  ]);
  return criadas + publicadas.filter((vaga) => !persistidas.has(vaga.id)).length;
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  const vagas = await listarVagas();
  return vagas.find((vaga) => vaga.id === id);
}

export async function listarEmpresas(): Promise<Empresa[]> {
  const [publicadas, editadas] = await Promise.all([
    buscarEmpresasPublicadas(),
    prisma.empresa.findMany(),
  ]);
  const porSlug = new Map(editadas.map((empresa) => [empresa.slug, empresa]));
  const slugsPublicados = new Set(publicadas.map((empresa) => empresa.slug));

  return [
    ...publicadas.map((empresa) => porSlug.get(empresa.slug) ?? empresa),
    ...editadas.filter((empresa) => !slugsPublicados.has(empresa.slug)),
  ];
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  // 1. o que foi editado pelo site tem prioridade
  const editada = await prisma.empresa.findUnique({ where: { slug } });
  if (editada) return editada;

  // 2. senão, vale a publicada pelo time
  const publicadas = await listarEmpresas();
  return publicadas.find((empresa) => empresa.slug === slug);
}

export async function buscarPessoaPorEmail(email: string) {
  return prisma.pessoa.findUnique({ where: { email } });
}

export async function emailJaTemConta(email: string) {
  return Boolean(await prisma.pessoa.findUnique({ where: { email }, select: { id: true } }));
}

export async function guardarPessoa(pessoa: {
  nome: string;
  email: string;
  senhaHash: string;
  papel: "candidata" | "empresa";
}) {
  return prisma.pessoa.create({ data: pessoa });
}

export async function listarVagasDoAutor(autorId: string) {
  return prisma.vaga.findMany({
    where: { autorId },
    orderBy: { criadaEm: "desc" },
    include: { _count: { select: { candidaturas: true } } },
  });
}

export async function listarCandidaturasDe(pessoaId: string) {
  return prisma.candidatura.findMany({
    where: { pessoaId },
    orderBy: { criadaEm: "desc" },
    include: { vaga: true },
  });
}

// ─── ESCRITA ───────────────────────────────────────────────────────────
export async function guardarVaga(vaga: Vaga, autorId: string | null) {
  await prisma.vaga.create({ data: { ...vaga, autorId } });
}
