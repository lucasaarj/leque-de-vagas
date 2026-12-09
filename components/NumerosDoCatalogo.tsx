import { contarVagas, listarVagas } from "@/lib/api";

// A REGRA QUE ECONOMIZA UMA HORA: quem espera é este componente, e o await
// mora AQUI DENTRO. Se a página fizer o await e passar o número por prop,
// ela já esperou — e o Suspense em volta não tem mais nada para fazer.
export default async function NumerosDoCatalogo() {
  const [vagas, total] = await Promise.all([listarVagas(), contarVagas()]);
  const iniciantes = vagas.filter((vaga) => vaga.aceitaIniciante).length;

  return (
    <p className="numeros">
      <strong>{total}</strong> vagas ·{" "}
      <strong>{iniciantes}</strong> aceitam quem está começando
    </p>
  );
}

import { buscarNumeros } from "@/lib/api";

export default async function NumerosDoCatalogo() {
  const numeros = await buscarNumeros();
  return (
    <p className="numeros">
      {numeros.total} vagas abertas · {numeros.aceitamIniciante} aceitam quem está começando
    </p>
  );
}
