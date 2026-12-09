import { notFound } from "next/navigation";
import { buscarEmpresa } from "@/lib/api";
import FormularioDaEmpresa from "./formulario";
import Link from "next/link";
import { usuarioAtual } from "@/lib/sessao";
import { podeEditarEmpresa } from "@/lib/permissoes";

export default async function EditarEmpresa({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const empresa = await buscarEmpresa(slug);
  if (!empresa) notFound();
  const quem = await usuarioAtual();
  if (!podeEditarEmpresa(quem, slug)) {
    return <section><h1>Editar {empresa.nome}</h1><p>Só quem fala por esta empresa pode editar o perfil.</p><Link href={`/empresas/${slug}`}>Voltar para a empresa</Link></section>;
  }

  return (
    <section>
      <h1>Editar {empresa.nome}</h1>
      <FormularioDaEmpresa empresa={empresa} />
    </section>
  );
}
