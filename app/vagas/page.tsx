import { Suspense } from "react";
import Link from "next/link";
import { buscarNumeros, listarVagas } from "@/lib/api";
import MuralDeVagas from "@/components/MuralDeVagas";
import NumerosDoCatalogo from "@/components/NumerosDoCatalogo";
import NumerosEsqueleto from "@/components/NumerosEsqueleto";
import ListaEsqueleto from "@/components/ListaEsqueleto";


type Filtros = { busca: string; area: string; senioridade: string; iniciante: string };

export default async function PaginaDeVagas({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const filtros: Filtros = {
    busca: typeof query.busca === "string" ? query.busca : "",
    area: typeof query.area === "string" ? query.area : "",
    senioridade: typeof query.senioridade === "string" ? query.senioridade : "",
    iniciante: query.iniciante === "true" || query.iniciante === "false" ? query.iniciante : "",
  };
  return (
    <>
      <h1>Vagas</h1>                          {/* chega em ~0 ms */}
      <p><Link href="/vagas/nova">Publicar uma vaga</Link></p>

      <Suspense fallback={<NumerosEsqueleto />}>
        <NumerosDoCatalogo />                {/* chega quando ficar pronto */}
      </Suspense>

      <Suspense fallback={<ListaEsqueleto />}>
        <ListagemDeVagas filtros={filtros} /> {/* async, busca sozinho */}
      </Suspense>
    </>
  );
}

// O componente que embrulha o mural da aula 03. Ele busca, o mural filtra.
async function ListagemDeVagas({ filtros }: { filtros: Filtros }) {
  const [vagas, numeros] = await Promise.all([listarVagas(filtros), buscarNumeros()]);
  return <MuralDeVagas vagas={vagas} filtros={filtros} areas={Object.keys(numeros.porArea)} senioridades={Object.keys(numeros.porSenioridade)} />;
}
