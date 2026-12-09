import { listarVagas } from "@/lib/api";
import MuralDeVagas from "@/components/MuralDeVagas";

export default async function PaginaDeVagas() {
  const vagas = await listarVagas();

  return <section><h1>Vagas para quem está começando</h1><p className="-mt-2 mb-5 max-w-prose text-suave">Encontre oportunidades em tecnologia para dar o próximo passo na carreira.</p><MuralDeVagas vagas={vagas} /></section>;
}
