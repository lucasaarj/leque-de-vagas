export default function Filtros({
  busca,
  aoMudarBusca,
  area,
  aoMudarArea,
  areas,
}: {
  busca: string;
  aoMudarBusca: (valor: string) => void;
  area: string;
  aoMudarArea: (valor: string) => void;
  areas: string[];
}) {
  return (
    <div className="grid gap-4 py-4">
      <label htmlFor="busca-vagas" className="sr-only">Buscar vagas por título ou empresa</label>
      <input
        id="busca-vagas"
        type="search"
        placeholder="Buscar por título ou empresa"
        value={busca}
        onChange={(e) => aoMudarBusca(e.target.value)}
      />

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
        {areas.map((nome) => (
          <button
            key={nome}
            type="button"
            aria-pressed={nome === area}
            className="rounded-full border border-borda px-3 py-1.5 text-sm text-suave aria-pressed:border-principal aria-pressed:text-principal"
            onClick={() => aoMudarArea(nome)}
          >
            {nome}
          </button>
        ))}
      </div>
    </div>
  );
}
