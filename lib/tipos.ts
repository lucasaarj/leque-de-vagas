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
  empresaSlug?: string;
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
  habilidades: string[];
  pessoaId?: string;
  enviadaEm: string;
};
