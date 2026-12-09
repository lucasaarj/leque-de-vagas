"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import type { Vaga } from "@/lib/tipos";

const NOMES = ["sobre", "vagas"] as const;

export default function AbasDaEmpresa({ empresa, sobre, vagas }: { empresa: string; sobre: string; vagas: Vaga[] }) {
  const [aba, setAba] = useState<(typeof NOMES)[number]>("sobre");
  const baseId = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const ativa = NOMES.indexOf(aba);

  function aoTeclar(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const proxima = (ativa + (event.key === "ArrowRight" ? 1 : NOMES.length - 1)) % NOMES.length;
    setAba(NOMES[proxima]);
    refs.current[proxima]?.focus();
  }

  return (
    <section className="mt-6">
      <div role="tablist" aria-label={`Informações sobre ${empresa}`} className="flex gap-2 border-b border-borda">
        {NOMES.map((nome, index) => (
          <button
            key={nome}
            ref={(element) => { refs.current[index] = element; }}
            id={`${baseId}-tab-${nome}`}
            type="button"
            role="tab"
            aria-selected={aba === nome}
            aria-controls={`${baseId}-panel`}
            tabIndex={aba === nome ? 0 : -1}
            onClick={() => setAba(nome)}
            onKeyDown={aoTeclar}
            className="rounded-t-lg border-b-2 border-transparent px-4 py-2 text-sm text-suave aria-selected:border-principal aria-selected:text-principal"
          >
            {nome === "sobre" ? "Sobre" : `Vagas (${vagas.length})`}
          </button>
        ))}
      </div>
      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${aba}`} tabIndex={0} className="py-4">
        {aba === "sobre" ? <p>{sobre}</p> : (
          vagas.length ? <ul className="grid list-none gap-3 p-0 sm:grid-cols-2">{vagas.map((vaga) => <li key={vaga.id} className="rounded-xl border border-borda bg-superficie p-4"><Link href={`/vagas/${vaga.id}`}>{vaga.titulo}</Link></li>)}</ul> : <p className="text-suave">Esta empresa não tem vagas abertas no momento.</p>
        )}
      </div>
    </section>
  );
}
