"use client";

export default function ErroAoSalvarPerfil({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <section role="alert" className="grid gap-3 rounded-xl border border-borda p-6">
      <h1>Não conseguimos salvar o perfil</h1>
      <p>A conexão com a API falhou. Tente novamente em alguns instantes.</p>
      <button type="button" onClick={retry} className="w-fit rounded-lg border border-borda px-4 py-2">Tentar novamente</button>
    </section>
  );
}
