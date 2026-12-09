"use client";   // obrigatório: este arquivo tem onClick, e o React precisa
              // dele no navegador para conseguir se recuperar do erro.

export default function ErroDaVaga({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <div className="rounded-xl border border-borda p-6">
      <h1>Não conseguimos carregar esta vaga</h1>

      {/* Português de gente. NÃO mostre error.message para quem usa o site:
          "fetch failed" não ajuda ninguém e ainda assusta. */}
      <p>A conexão com a nossa fonte de dados falhou. Isso costuma ser
         momentâneo.</p>

      <button type="button" onClick={() => retry()} className="rounded-lg border border-borda px-4 py-2">Tentar de novo</button>
    </div>
  );
}
