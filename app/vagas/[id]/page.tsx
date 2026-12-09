import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarVaga, listarVagas } from "@/lib/api";
import BotaoCopiarLink from "@/components/BotaoCopiarLink";
import DescricaoDaVaga from "@/components/DescricaoDaVaga";
import FormularioDeCandidatura from "@/components/FormularioDeCandidatura";
import { prisma } from "@/lib/prisma";

export async function generateStaticParams() {
  const vagas = await listarVagas();
  return vagas.map((vaga) => ({ id: vaga.id }));
}

export default async function PaginaDaVaga({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vaga = await buscarVaga(id);
  if (!vaga) notFound();
  const total = await prisma.candidatura.count({ where: { vagaId: id } });

  return (
    <article className="grid gap-4">
      {/* Título e ficha: vêm prontos do servidor. Não mudam depois. */}
      <h1>{vaga.titulo}</h1>
      <p className="text-sm text-suave">
        {vaga.empresa} · {vaga.area} · {vaga.senioridade} · {vaga.local}
      </p>

      {/* Daqui pra baixo, três componentes de cliente lado a lado.
          Cada um tem a própria memória, e nenhum sabe do outro. */}
      <BotaoCopiarLink titulo={vaga.titulo} />
      <DescricaoDaVaga texto={vaga.descricao} />

      <Link href={`/empresas/${vaga.empresaSlug}`}>ver a empresa</Link>

      <section aria-labelledby="candidatar-se">
      <h2 id="candidatar-se">Candidatar-se</h2>
      <p className="text-sm text-suave">{total} candidaturas</p>
      <FormularioDeCandidatura vaga={vaga} />
      </section>
    </article>
  );
}
