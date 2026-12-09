-- Accounts and ownership introduced in module 7.
CREATE TABLE "Pessoa" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senhaHash" TEXT NOT NULL,
    "papel" TEXT NOT NULL DEFAULT 'candidata',
    "empresaSlug" TEXT
);

CREATE UNIQUE INDEX "Pessoa_email_key" ON "Pessoa"("email");

ALTER TABLE "Vaga" ADD COLUMN "autorId" TEXT REFERENCES "Pessoa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
CREATE INDEX "Vaga_autorId_idx" ON "Vaga"("autorId");

ALTER TABLE "Candidatura" ADD COLUMN "pessoaId" TEXT REFERENCES "Pessoa"("id") ON DELETE CASCADE ON UPDATE CASCADE;
CREATE INDEX "Candidatura_pessoaId_idx" ON "Candidatura"("pessoaId");
CREATE UNIQUE INDEX "Candidatura_vagaId_email_key" ON "Candidatura"("vagaId", "email");
