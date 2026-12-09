import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buscarEmpresa, listarVagasDaEmpresa } from "@/lib/api";
import AbasDaEmpresa from "@/components/AbasDaEmpresa";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const empresa = await buscarEmpresa(slug);
  if (!empresa) return { title: "Empresa não encontrada · Leque de Vagas" };

  return {
    title: `${empresa.nome} · Leque de Vagas`,
    description: empresa.sobre.slice(0, 150),
  };
}

export default async function PaginaDaEmpresa({ params }: Props) {
  const { slug } = await params;

  // As duas buscas não dependem uma da outra, então elas podem acontecer
  // AO MESMO TEMPO. Dois `await` em linhas separadas seriam uma espera
  // atrás da outra — o dobro do tempo, de graça.
  const [empresa, vagas] = await Promise.all([
    buscarEmpresa(slug),
    listarVagasDaEmpresa(slug),
  ]);

  if (!empresa) notFound();

  return (
    <section>
      <h1>{empresa.nome}</h1>

      {/* AbasDaEmpresa continua cliente, continua com useState("sobre").
          A aula 03 fica inteira de pé: só a origem dos dados mudou. */}
      <AbasDaEmpresa empresa={empresa.nome} sobre={empresa.sobre} vagas={vagas} />
    </section>
  );
}
