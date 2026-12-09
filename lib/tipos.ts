export type Vaga = {
  id: string;
  titulo: string;
  empresa: string;
  empresaSlug: string;
  area: string;
  senioridade: string;
  local: string;
  aceitaIniciante: boolean;
  descricao: string;
  autorId: string | null;
  publicadaEm: string;
  arquivada: boolean;
};

export type VagaNova = Omit<Vaga, "id" | "empresa" | "autorId" | "publicadaEm" | "arquivada">;

export type Empresa = {
  slug: string;
  nome: string;
  sobre: string;
  site: string;
};

export type Pessoa = {
  id: string;
  nome: string;
  email: string;
  papel: "candidata" | "empresa";
  empresaSlug: string | null;
};

export type Numeros = {
  total: number;
  aceitamIniciante: number;
  arquivadas: number;
  porArea: Record<string, number>;
  porSenioridade: Record<string, number>;
};

export type Estado = {
  ok: boolean;
  erros: Record<string, string>;
  valores: Record<string, string>;
  mensagem?: string;
};

export const ESTADO_INICIAL: Estado = { ok: false, erros: {}, valores: {} };

export const HABILIDADES = ["HTML", "CSS", "JavaScript", "React", "SQL"] as const;
export type Habilidade = (typeof HABILIDADES)[number];

export type Candidatura = {
  id: string;
  vagaId: string;
  nome: string;
  email: string;
  habilidades: Habilidade[];
  enviadaEm: string;
  pessoaId?: string;
  vaga: { id: string; titulo: string; empresa: string };
};
