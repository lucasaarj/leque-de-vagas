import { buscarNumeros, listarVagas } from "@/lib/api";
import MuralDeVagas from "@/components/MuralDeVagas";

export const dynamic = "force-dynamic";

export default async function PaginaDeVagas() {
  const [vagas, numeros] = await Promise.all([listarVagas(), buscarNumeros()]);

  return <section><h1>Vagas para quem está começando</h1><p className="-mt-2 mb-5 max-w-prose text-suave">Encontre oportunidades em tecnologia para dar o próximo passo na carreira.</p><MuralDeVagas vagas={vagas} filtros={{ busca: "", area: "", senioridade: "", iniciante: "" }} areas={Object.keys(numeros.porArea)} senioridades={Object.keys(numeros.porSenioridade)} /></section>;
}
