/* Aparece enquanto a rota de vagas está sendo preparada.
   Versão esqueleto: caixinhas no formato do conteúdo que vem depois. Fica
   melhor que "Carregando…" porque a tela não pula quando o dado chega. */
export default function Loading() {
  return (
    <ul className="grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2" aria-hidden="true">
      {[1, 2, 3, 4].map((n) => (
        <li key={n} className="h-18 rounded-xl bg-superficie motion-safe:animate-pulse" />
      ))}
    </ul>
  );
}
