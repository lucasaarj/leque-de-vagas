import type { Quem } from "@/lib/sessao";

export function podePublicar(quem: Quem | null): quem is Quem & { empresaSlug: string } {
  return quem?.papel === "empresa" && typeof quem.empresaSlug === "string";
}

export function podeEditarEmpresa(quem: Quem | null, slug: string) {
  return quem?.papel === "empresa" && quem.empresaSlug === slug;
}

export function podeCandidatar(quem: Quem | null): quem is Quem {
  return quem?.papel === "candidata";
}

export function podeEditarVaga(quem: Quem | null, vaga: { autorId: string | null }) {
  return podeArquivar(quem, vaga);
}

export function podeDesistir(quem: Quem | null, candidatura: { pessoaId?: string | null }) {
  return quem?.papel === "candidata" && candidatura.pessoaId === quem.id;
}

export function podeArquivar(quem: Quem | null, vaga: { autorId: string | null }) {
  return quem !== null && vaga.autorId !== null && vaga.autorId === quem.id;
}
