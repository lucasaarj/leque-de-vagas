import { cache } from "react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export const usuarioAtual = cache(async () => {
  const session = await auth();
  const id = session?.user?.id;
  if (!id) return null;

  return prisma.pessoa.findUnique({
    where: { id },
    select: { id: true, nome: true, email: true, papel: true, empresaSlug: true },
  });
});

export type Quem = NonNullable<Awaited<ReturnType<typeof usuarioAtual>>>;
