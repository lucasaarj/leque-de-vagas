import type { Metadata } from "next";
import Link from "next/link";
import { listarEmpresas, listarVagas } from "@/lib/api";

export const dynamic = "force-dynamic";

// Rota sem [param] não precisa de função: o título não depende de dado.
// Um objeto exportado basta, e ele substitui o title do layout nesta rota.
export const metadata: Metadata = {
  title: "Empresas · Leque de Vagas",
  description: "As empresas que publicam vagas para quem está migrando para tecnologia.",
};

export default async function Empresas() {
  const [empresas, vagas] = await Promise.all([listarEmpresas(), listarVagas()]);

  return (
    <section>
      <h1>Empresas</h1>

      <ul className="grid list-none gap-3 p-0 sm:grid-cols-2">
        {empresas.map((empresa) => {
          const quantas = vagas.filter(
            (vaga) => vaga.empresaSlug === empresa.slug,
          ).length;

          return (
            <li key={empresa.slug} className="rounded-xl border border-borda bg-superficie p-4">
              <Link href={`/empresas/${empresa.slug}`}>
                {empresa.nome}
                <span className="mt-1 block text-sm text-suave">
                  {quantas === 1 ? "1 vaga aberta" : `${quantas} vagas abertas`}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
