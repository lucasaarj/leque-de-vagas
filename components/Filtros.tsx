import Link from "next/link";

export default function Filtros({
  filtros,
  areas,
  senioridades,
}: {
  filtros: { busca: string; area: string; senioridade: string; iniciante: string };
  areas: string[];
  senioridades: string[];
}) {
  return (
    <form action="/vagas" method="get" className="grid gap-4 py-4 sm:grid-cols-2 lg:grid-cols-4">
      <label className="grid gap-1 text-sm">
        Buscar por título ou empresa
        <input name="busca" type="search" defaultValue={filtros.busca} placeholder="Ex.: pessoa desenvolvedora" />
      </label>
      <label className="grid gap-1 text-sm">
        Área
        <select name="area" defaultValue={filtros.area}>
          <option value="">Todas as áreas</option>
          {areas.map((area) => <option key={area} value={area}>{area}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Senioridade
        <select name="senioridade" defaultValue={filtros.senioridade}>
          <option value="">Todas as senioridades</option>
          {senioridades.map((senioridade) => <option key={senioridade} value={senioridade}>{senioridade}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Aceita iniciantes
        <select name="iniciante" defaultValue={filtros.iniciante}>
          <option value="">Todas</option>
          <option value="true">Sim</option>
          <option value="false">Não</option>
        </select>
      </label>
      <div className="flex items-center gap-3 sm:col-span-2 lg:col-span-4">
        <button type="submit" className="rounded-lg bg-principal px-4 py-2 text-fundo">Aplicar filtros</button>
        <Link href="/vagas" className="rounded-lg border border-borda px-4 py-2">Limpar filtros</Link>
      </div>
    </form>
  );
}
