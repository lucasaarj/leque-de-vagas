import Link from "next/link";
import type { Vaga } from "@/lib/tipos";

export default function CardDeVaga({ vaga }: { vaga: Vaga }) {
  return (
    <li className="rounded-xl border border-borda bg-superficie p-4">
      <article className="grid gap-2">
      <Link href={`/vagas/${vaga.id}`}>
        {vaga.titulo}
        <span className="mt-1 block text-sm text-suave">{vaga.empresa} · {vaga.area} · {vaga.senioridade} · {vaga.local}</span>
      </Link>
      {vaga.aceitaIniciante && <span className="inline-flex w-fit rounded-full bg-sucesso-fundo px-3 py-1 text-sm font-medium text-sucesso">Aceita quem está começando</span>}
      </article>
    </li>
  );
}
