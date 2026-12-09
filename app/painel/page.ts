<BotaoDeApagar
                acao={desistir.bind(null, c.id)}
                pergunta={`Desistir da candidatura${c.vaga ? ` a "${c.vaga.titulo}"` : ""}?`}
                enviando="Desistindo…"
              >
                Desistir
              </BotaoDeApagar>
