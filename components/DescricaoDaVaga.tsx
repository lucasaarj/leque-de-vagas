"use client";

import { useId, useState } from "react";
import Botao from "@/components/ui/Botao";

const LIMITE = 180;

export default function DescricaoDaVaga({ texto }: { texto: string }) {
  const [aberta, setAberta] = useState(false);
  const id = useId();
  const cabeInteira = texto.length <= LIMITE;
  const visivel = aberta || cabeInteira ? texto : texto.slice(0, LIMITE) + "...";
  
  return (
    <div>
      <p id={id}>{visivel}</p>
      {!cabeInteira && (
        <Botao variante="secundario" aria-expanded={aberta} aria-controls={id} onClick={() => setAberta(!aberta)}>
          {aberta ? "Ver menos" : "Ver mais"}<span aria-hidden="true" className="inline-block transition-transform group-aria-expanded:rotate-180">⌄</span>
        </Botao>
      )}
    </div>
  );
}
