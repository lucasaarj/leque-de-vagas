import type { Vaga, Empresa, Candidatura, Pessoa } from "@/lib/tipos";

const API = "/api/leque-de-vagas/equipe/leque-de-vagas";

export type Gravou<T> =
  | { ok: true; dado: T }
  | { ok: false; status: number; erros: Record<string, string>; mensagem: string };

async function ler<T>(caminho: string, etiqueta: string): Promise<T | undefined> {
  const resposta = await fetch(`${API}${caminho}`, {
    next: { revalidate: 60, tags: [etiqueta] },
  });

  if (resposta.status === 404) return undefined;
  if (!resposta.ok) {
    throw new Error(`GET ${caminho} respondeu ${resposta.status}`);
  }

  return resposta.json();
}

async function gravar<T>(
  metodo: string,
  caminho: string,
  corpo?: unknown,
): Promise<Gravou<T>> {
  const resposta = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });

  if (resposta.status >= 500) {
    throw new Error(`${metodo} ${caminho} respondeu ${resposta.status}`);
  }

  if (resposta.status === 204) {
    return { ok: true, dado: null as T };
  }

  const lido = await resposta.json();

  if (resposta.ok) {
    return { ok: true, dado: lido };
  }

  return {
    ok: false,
    status: resposta.status,
    erros: lido.campos ?? {},
    mensagem: lido.erro ?? "Não foi possível concluir a operação.",
  };
}

export async function listarVagas(): Promise<Vaga[]> {
  return (await ler<Vaga[]>("/vagas", "vagas")) ?? [];
}

export async function contarVagas(): Promise<number> {
  const numeros = await ler<{ total: number }>("/numeros", "vagas");
  return numeros?.total ?? 0;
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  return ler<Vaga>(`/vagas/${id}`, "vagas");
}

export async function listarEmpresas(): Promise<Empresa[]> {
  return (await ler<Empresa[]>("/empresas", "empresas")) ?? [];
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  return ler<Empresa>(`/empresas/${slug}`, "empresas");
}

export async function guardarVaga(vaga: Vaga): Promise<Gravou<Vaga>> {
  const { id: _id, empresa: _empresa, publicadaEm: _publicadaEm, arquivada: _arquivada, ...dados } = vaga;
  return gravar<Vaga>("POST", "/vagas", dados);
}

export async function buscarPessoa(id: string): Promise<Pessoa | undefined> {
  const resposta = await fetch(`${API}/pessoas/${id}`, { cache: "no-store" });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) {
    throw new Error(`GET /pessoas/${id} respondeu ${resposta.status}`);
  }
  return resposta.json();
}

export async function listarCandidaturasDaVaga(vagaId: string): Promise<Candidatura[]> {
  return (await ler<Candidatura[]>(`/vagas/${vagaId}/candidaturas`, "vagas")) ?? [];
}
