import type { Metadata } from "next";
import FormularioDeCadastro from "./formulario";

export const metadata: Metadata = { title: "Cadastro · Leque de Vagas" };

export default function Cadastro() {
  return <section><h1>Criar conta</h1><p>Ao se cadastrar, sua conta será de candidata.</p><FormularioDeCadastro /></section>;
}
