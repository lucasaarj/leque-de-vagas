export async function desistir(id: string, estadoAnterior: Estado): Promise<Estado> {
  const [quem, candidatura] = await Promise.all([usuarioAtual(), buscarCandidatura(id)]);
  if (!candidatura || !podeDesistir(quem, candidatura)) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Só quem se candidatou pode desistir." };
  }

  const gravou = await apagarCandidatura(candidatura.id);
  if (!gravou.ok) return { ok: false, erros: {}, valores: {}, mensagem: gravou.mensagem };

  updateTag("candidaturas");
  return { ok: true, erros: {}, valores: {} };
}
