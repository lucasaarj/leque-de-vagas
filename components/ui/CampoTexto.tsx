import { useId, type ComponentProps } from "react";

type Props = ComponentProps<"textarea"> & { rotulo: string; erro?: string };

export default function CampoTexto({ rotulo, erro, id, className = "", ...props }: Props) {
  const gerado = useId();
  const campoId = id ?? gerado;
  const erroId = `${campoId}-erro`;
  return (
    <div className="grid gap-1">
      <label htmlFor={campoId} className="text-sm text-suave">{rotulo}</label>
      <textarea id={campoId} aria-invalid={erro ? true : undefined} aria-describedby={erro ? erroId : undefined} className={`aria-[invalid=true]:border-erro ${className}`} {...props} />
      {erro && <p id={erroId} className="m-0 text-sm text-erro">{erro}</p>}
    </div>
  );
}
