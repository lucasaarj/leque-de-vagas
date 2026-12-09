"use server";

import { revalidatePath } from "next/cache";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { arquivarVaga, buscarVaga } from "@/lib/api";

// Esta ação não usa useActionState: ela não tem erro para mostrar na tela
// nem campo para devolver preenchido. Então ela recebe UM argumento só —
// o FormData — e é ligada direto no action= do <form>.
export async function arquivar(dados: FormData) {
  // Sim, mesmo com um campo só. Este POST chega igual aos outros, e um
  // id vazio percorreria o resto da função sem ninguém notar.
  const analise = EsquemaDeArquivar.safeParse(Object.fromEntries(dados));
  if (!analise.success) throw new Error("ID de vaga inválido.");

  const vaga = await buscarVaga(analise.data.id);
  if (!vaga) throw new Error("A vaga não existe ou já foi arquivada.");
  arquivarVaga(analise.data.id);

  // ─── O TESTE QUE VALE NOTA ──────────────────────────────────────────
  // revalidateTag("vagas") manda buscar o vagas.json de novo. Só que a
  // lista de arquivadas NÃO veio de fetch nenhum: ela é um Set em
  // memória. O JSON volta igualzinho, e a vaga continua na tela.
  //
  // O que precisa ser refeito aqui é a RENDERIZAÇÃO da rota — e quem faz
  // isso é o revalidatePath. Rode com um, depois com o outro, e escreva
  // no PR o que aconteceu em cada caso.
  revalidatePath("/vagas");
}