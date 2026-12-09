import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const senhaHash = await bcrypt.hash("leque1234", 10);
const pessoas = [
  { nome: "Ana Souza", email: "ana@exemplo.com", papel: "empresa", empresaSlug: "aurora-tech" },
  { nome: "Bruno Lima", email: "bruno@exemplo.com", papel: "empresa", empresaSlug: "nuvem-rosa" },
  { nome: "Carla Dias", email: "carla@exemplo.com", papel: "candidata", empresaSlug: null },
];

try {
  for (const pessoa of pessoas) {
    await prisma.pessoa.upsert({
      where: { email: pessoa.email },
      update: { ...pessoa, senhaHash },
      create: { ...pessoa, senhaHash },
    });
  }
  console.log("Contas de demonstração atualizadas.");
} finally {
  await prisma.$disconnect();
}
