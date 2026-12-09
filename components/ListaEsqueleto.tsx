// O segundo fallback. Mesma regra do irmão: altura parecida com a da lista
// real, para a página não pular quando os cartões chegarem. Três cartões
// bastam -- ninguém olha o esqueleto tempo suficiente para contar.
export default function ListaEsqueleto() {
  return (
    <div className="grid gap-3 sm:grid-cols-2" aria-hidden="true">
      <div className="h-18 rounded-xl bg-superficie motion-safe:animate-pulse" />
      <div className="h-18 rounded-xl bg-superficie motion-safe:animate-pulse" />
      <div className="h-18 rounded-xl bg-superficie motion-safe:animate-pulse" />
    </div>
  );
}
