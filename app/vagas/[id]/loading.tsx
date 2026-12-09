// Este arquivo já existe desde a aula 02 e quase nunca aparecia — não havia
// o que esperar. Agora há uma rede no caminho, e ele passa a ter trabalho.

export default function Carregando() {
  return (
    // A REGRA: o esqueleto tem MAIS OU MENOS a altura do conteúdo real.
    // Um "Carregando..." de uma linha no lugar de um bloco de 300px faz a
    // página inteira pular quando o dado chega — e o dedo de quem já ia
    // clicar acerta outra coisa.
    <div className="grid gap-3" aria-busy="true" aria-hidden="true">
      <div className="h-8 w-3/5 rounded-md bg-superficie motion-safe:animate-pulse" />
      <div className="h-4 rounded-md bg-superficie motion-safe:animate-pulse" />
      <div className="h-4 rounded-md bg-superficie motion-safe:animate-pulse" />
      <div className="h-4 w-1/3 rounded-md bg-superficie motion-safe:animate-pulse" />
    </div>
  );
}
