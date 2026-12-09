import { cache } from "react";
import { auth } from "@/auth";
import { buscarPessoa } from "@/lib/api";

export const usuarioAtual = cache(async () => {
  const session = await auth();
  const id = session?.user?.id;
  if (!id) return null;

  return (await buscarPessoa(id)) ?? null;
});

export type Quem = NonNullable<Awaited<ReturnType<typeof usuarioAtual>>>;
