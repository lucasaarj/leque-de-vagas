import type { Candidatura, Empresa, Numeros, Pessoa, Vaga, VagaNova } from "@/lib/tipos";

const API = "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas";

export type FiltrosDeVagas = {
  busca?: string;
  area?: string;
  senioridade?: string;
  iniciante?: string;
};

export type Gravou<T> =
  | { ok: true; dado: T }
  | { ok: false; status: number; erros: Record<string, string>; mensagem: string };

async function ler<T>(caminho: string, etiqueta: string): Promise<T | undefined> {
  const resposta = await fetch(`${API}${caminho}`, {
    next: { revalidate: 60, tags: [etiqueta] },
  });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) throw new Error(`GET ${caminho} respondeu ${resposta.status}`);
  return resposta.json();
}

async function gravar<T>(metodo: string, caminho: string, corpo?: unknown): Promise<Gravou<T>> {
  const resposta = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  if (resposta.status >= 500) throw new Error(`${metodo} ${caminho} respondeu ${resposta.status}`);
  if (resposta.status === 204) return { ok: true, dado: null as T };
  const lido = await resposta.json();
  if (resposta.ok) return { ok: true, dado: lido };
  return {
    ok: false,
    status: resposta.status,
    erros: lido.campos ?? {},
    mensagem: lido.erro ?? "Não foi possível concluir a operação.",
  };
}

export async function listarVagas(filtros: FiltrosDeVagas = {}): Promise<Vaga[]> {
  const parametros = new URLSearchParams();
  if (filtros.busca) parametros.set("busca", filtros.busca);
  if (filtros.area) parametros.set("area", filtros.area);
  if (filtros.senioridade) parametros.set("senioridade", filtros.senioridade);
  if (filtros.iniciante) parametros.set("iniciante", filtros.iniciante);
  const query = parametros.size ? `?${parametros.toString()}` : "";
  return (await ler<Vaga[]>(`/vagas${query}`, "vagas")) ?? [];
}

export async function contarVagas(): Promise<number> {
  const numeros = await buscarNumeros();
  return numeros?.total ?? 0;
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  return ler<Vaga>(`/vagas/${encodeURIComponent(id)}`, "vagas");
}

export async function listarEmpresas(): Promise<Empresa[]> {
  return (await ler<Empresa[]>("/empresas", "empresas")) ?? [];
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  return ler<Empresa>(`/empresas/${encodeURIComponent(slug)}`, "empresas");
}

export async function listarVagasDaEmpresa(slug: string): Promise<Vaga[]> {
  return (await ler<Vaga[]>(`/empresas/${encodeURIComponent(slug)}/vagas`, "vagas")) ?? [];
}

export async function listarVagasDoAutor(autorId: string): Promise<Vaga[]> {
  return (await ler<Vaga[]>(`/vagas?autor=${encodeURIComponent(autorId)}`, "vagas")) ?? [];
}

export async function buscarPessoa(id: string): Promise<Pessoa | undefined> {
  const resposta = await fetch(`${API}/pessoas/${encodeURIComponent(id)}`, { cache: "no-store" });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) throw new Error(`GET /pessoas/${id} respondeu ${resposta.status}`);
  return resposta.json();
}

export async function conferirLogin(email: string, senha: string): Promise<Gravou<Pessoa>> {
  return gravar<Pessoa>("POST", "/sessoes", { email, senha });
}

export async function guardarPessoa(pessoa: { nome: string; email: string; senha: string }): Promise<Gravou<Pessoa>> {
  return gravar<Pessoa>("POST", "/pessoas", pessoa);
}

export async function guardarVaga(vaga: VagaNova & { empresaSlug: string; autorId: string }): Promise<Gravou<Vaga>> {
  return gravar<Vaga>("POST", "/vagas", vaga);
}

export async function trocarVaga(id: string, vaga: VagaNova): Promise<Gravou<Vaga>> {
  return gravar<Vaga>("PUT", `/vagas/${encodeURIComponent(id)}`, vaga);
}

export async function apagarVaga(id: string): Promise<Gravou<null>> {
  return gravar<null>("DELETE", `/vagas/${encodeURIComponent(id)}`);
}

export async function guardarEmpresa(slug: string, empresa: Omit<Empresa, "slug">): Promise<Gravou<Empresa>> {
  return gravar<Empresa>("PUT", `/empresas/${encodeURIComponent(slug)}`, empresa);
}

export async function guardarCandidatura(
  vagaId: string,
  candidatura: Pick<Candidatura, "nome" | "email" | "habilidades"> & { pessoaId: string },
): Promise<Gravou<Candidatura>> {
  return gravar<Candidatura>("POST", `/vagas/${encodeURIComponent(vagaId)}/candidaturas`, candidatura);
}

export async function listarCandidaturasDe(pessoaId: string): Promise<Candidatura[]> {
  return (await ler<Candidatura[]>(`/pessoas/${encodeURIComponent(pessoaId)}/candidaturas`, "candidaturas")) ?? [];
}

export async function contarCandidaturas(vagaId: string): Promise<number> {
  const candidaturas = await ler<Candidatura[]>(`/vagas/${encodeURIComponent(vagaId)}/candidaturas`, "candidaturas");
  return candidaturas?.length ?? 0;
}

export async function buscarNumeros(): Promise<Numeros> {
  const numeros = await ler<Numeros>("/numeros", "vagas");
  if (!numeros) throw new Error("GET /numeros respondeu 404");
  return numeros;
}

export async function buscarCandidatura(id: string): Promise<Candidatura | undefined> {
  return ler<Candidatura>(`/candidaturas/${encodeURIComponent(id)}`, "candidaturas");
}

export async function apagarCandidatura(id: string): Promise<Gravou<null>> {
  return gravar<null>("DELETE", `/candidaturas/${encodeURIComponent(id)}`);
}

export async function arquivarVaga(id: string): Promise<Gravou<Vaga>> {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: true });
}

export async function desarquivarVaga(id: string): Promise<Gravou<Vaga>> {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: false });
}

export async function listarArquivadasDoAutor(autorId: string): Promise<Vaga[]> {
  return (await ler<Vaga[]>(`/vagas?autor=${encodeURIComponent(autorId)}&arquivada=true`, "vagas")) ?? [];
}

export async function apagarPessoa(id: string): Promise<Gravou<null>> {
  return gravar<null>("DELETE", `/pessoas/${encodeURIComponent(id)}`);
}
