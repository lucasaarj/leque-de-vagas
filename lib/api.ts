import type { Vaga, Empresa, Candidatura } from "@/lib/tipos";

const FONTE = "https://raw.githubusercontent.com/lucasaarj/leque-de-vagas/main/dados";

// ─── O DEPÓSITO ────────────────────────────────────────────────────────
// A memória do PROCESSO. Some quando o servidor reinicia, e no site
// publicado cada instância tem a sua. Isso não é gambiarra escondida: é a
// peça que falta, e ela tem data — AULA 06, banco de dados.
//
// O que importa hoje é que ela mora AQUI, atrás das mesmas funções que o
// resto do projeto já chama. Na aula 06, estas linhas viram um insert e
// nenhuma ação, nenhum formulário e nenhuma página fica sabendo.
const criadas: Vaga[] = [];
const arquivadas = new Set<string>();
const candidaturas: Candidatura[] = [];
const editadas = new Map<string, Empresa>();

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

// O NOME NÃO MUDA. Toda página do projeto chama esta função desde a aula
// 04 — a listagem, o detalhe, o generateStaticParams, os números. Mudar o
// que ela faz por dentro sem mudar a assinatura é exatamente a compra que
// o lib/api.ts fez naquela semana, sendo usada agora.
export async function listarVagas(): Promise<Vaga[]> {
  const publicadas = await buscarVagasPublicadas();

  return [...criadas, ...publicadas]
    .filter((vaga) => !arquivadas.has(vaga.id));   // frente 4
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  const vagas = await listarVagas();
  return vagas.find((vaga) => vaga.id === id);
}

// Mesma ideia do lado das empresas, e a frente 2 depende dela: sem esta
// linha o guardarEmpresa grava num Map que ninguém lê, e a edição
// "funciona" sem nunca aparecer na tela. Escrita sem leitura do outro
// lado é o bug mais silencioso da semana.
export async function listarEmpresas(): Promise<Empresa[]> {
  const publicadas = await buscarEmpresasPublicadas();   // o fetch da aula 04
  return publicadas.map((e) => editadas.get(e.slug) ?? e);
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  const empresas = await listarEmpresas();
  return empresas.find((empresa) => empresa.slug === slug);
}

// ─── ESCRITA ───────────────────────────────────────────────────────────
// Nenhuma delas é `async`, porque escrever em memória não espera nada.
// Pôr `async` agora "para já ficar parecido com banco" é adivinhar o
// futuro; na aula 06 o TypeScript aponta cada chamada que passa a
// precisar de await, e o conserto leva cinco minutos.
export function guardarVaga(vaga: Vaga) {
  criadas.unshift(vaga);        // no começo: a mais nova aparece primeiro
}

export function arquivarVaga(id: string) {
  arquivadas.add(id);
}

export function guardarCandidatura(candidatura: Candidatura) {
  candidaturas.push(candidatura);
}

export function guardarEmpresa(empresa: Empresa) {
  editadas.set(empresa.slug, empresa);
}