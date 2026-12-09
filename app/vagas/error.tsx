"use client";

export default function ErroDoMural({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <section role="alert" className="rounded-xl border border-borda p-6">
      <h1>Não conseguimos carregar as vagas</h1>
      <p>A conexão com a API falhou. Tente novamente em alguns instantes.</p>
      <button type="button" onClick={retry} className="rounded-lg border border-borda px-4 py-2">
        Tentar novamente
      </button>
    </section>
  );
}
