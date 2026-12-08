import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarVaga } from "@/lib/api";
import BotaoCopiarLink from "@/components/BotaoCopiarLink";
import DescricaoDaVaga from "@/components/DescricaoDaVaga";
import FormularioDeCandidatura from "@/components/FormularioDeCandidatura";
import { prisma } from "@/lib/prisma";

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
    <article>
      {/* Título e ficha: vêm prontos do servidor. Não mudam depois. */}
      <h1>{vaga.titulo}</h1>
      <p>
        {vaga.empresa} · {vaga.area} · {vaga.senioridade} · {vaga.local}
      </p>

      {/* Daqui pra baixo, três componentes de cliente lado a lado.
          Cada um tem a própria memória, e nenhum sabe do outro. */}
      <BotaoCopiarLink titulo={vaga.titulo} />
      <DescricaoDaVaga texto={vaga.descricao} />

      <Link href={`/empresas/${vaga.empresaSlug}`}>ver a empresa</Link>

      <h2>Candidatar-se</h2>
      <p>{total} candidaturas</p>
      <FormularioDeCandidatura vaga={vaga} />
    </article>
  );
}