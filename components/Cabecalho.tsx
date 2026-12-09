// Repare: este arquivo NÃO tem "use client". Ele só usa o MenuLink, e quem
// precisa rodar no navegador é o MenuLink, não ele. A linha marca a porta,
// não cada móvel da casa.
import MenuLink from "./MenuLink";

export default function Cabecalho() {
  return (
    <header className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-borda px-4 py-4">
      <strong className="text-lg">Leque de Vagas</strong>
      <nav aria-label="Principal" className="flex flex-wrap gap-x-4 gap-y-2">
        <MenuLink href="/">Início</MenuLink>
        <MenuLink href="/vagas">Vagas</MenuLink>
        <MenuLink href="/empresas">Empresas</MenuLink>
        <MenuLink href="/sobre">Sobre</MenuLink>
        <MenuLink href="/termos">Termos</MenuLink>
        <MenuLink href="/painel">Minha área</MenuLink>
      </nav>
    </header>
  );
}
