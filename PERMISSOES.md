# Regras de permissão

| Ação | Quem pode | Regra verificada no servidor |
| --- | --- | --- |
| Cadastrar | Qualquer pessoa | A conta sempre é criada como candidata. |
| Publicar vaga | Conta de empresa | A empresa e a pessoa autora vêm da sessão. |
| Editar perfil de empresa | Conta vinculada à empresa | O slug da URL precisa ser o da empresa da sessão. |
| Candidatar-se | Candidata autenticada | Nome e e-mail vêm da sessão; a vaga precisa estar aberta. |
| Arquivar vaga | Pessoa autora | O `autorId` da vaga precisa ser o id da sessão. Vagas sem autora não podem ser arquivadas. |

As funções correspondentes ficam em `lib/permissoes.ts`. As páginas as usam para orientar a interface e as Server Actions repetem a checagem antes de gravar.
