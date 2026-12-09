import Filtros from "./Filtros";
import CardDeVaga from "./CardDeVaga";
import type { Vaga } from "@/lib/tipos";

type FiltrosAtivos = { busca: string; area: string; senioridade: string; iniciante: string };

export default function MuralDeVagas({
  vagas,
  filtros,
  areas,
  senioridades,
}: {
  vagas: Vaga[];
  filtros: FiltrosAtivos;
  areas: string[];
  senioridades: string[];
}) {
  return (
    <section>
      <Filtros filtros={filtros} areas={areas} senioridades={senioridades} />
      <p className="py-2 text-sm text-suave" aria-live="polite">
        <strong>{vagas.length}</strong> vagas encontradas
      </p>
      {vagas.length === 0 ? (
        <p>Nenhuma vaga com esses filtros. Tente outra combinação.</p>
      ) : (
        <ul className="grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
          {vagas.map((vaga) => <CardDeVaga key={vaga.id} vaga={vaga} />)}
        </ul>
      )}
    </section>
  );
}
