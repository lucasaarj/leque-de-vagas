// O fallback. Mesma altura, mesma margem, mesmo lugar — para a linha de
// baixo não se mexer no instante em que o número chega.
export default function NumerosEsqueleto() {
  return <p className="h-6 max-w-80 animate-pulse rounded-md bg-superficie motion-reduce:animate-none" aria-hidden="true">&nbsp;</p>;
}
