import { listarVagas } from "@/lib/api";
import MuralDeVagas from "@/components/MuralDeVagas";

export default async function PaginaDeVagas() {
  const vagas = await listarVagas();

  return <MuralDeVagas vagas={vagas} />;
}