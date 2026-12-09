// Sem <html> e sem <body>: só o layout da RAIZ tem essas duas tags.
// Layout aninhado devolve só um pedaço de tela.
export default function LayoutVagas({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-suave">Vagas abertas</p>
      {children}
    </section>
  );
}
