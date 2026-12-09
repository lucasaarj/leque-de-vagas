# Leque de Vagas · equipe leque-de-vagas

Mural acadêmico de vagas de entrada em tecnologia para quem está migrando de carreira. Empresas publicam oportunidades; candidatas encontram vagas que aceitam iniciantes e podem se candidatar pelo site. Projeto do curso Introdução ao Next.js, de NickDev.

- **Repositório:** [lucasaarj/leque-de-vagas](https://github.com/lucasaarj/leque-de-vagas)
- **Site:** [leque-de-vagas-sepia.vercel.app](https://leque-de-vagas-sepia.vercel.app) (o deploy da branch `modulo_11` está sendo validado antes da atualização da `main`).
- **Dados:** API do Leque de Vagas, equipe `leque-de-vagas` · [documentação](https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/docs)

## A equipe

| Pessoa | Frente | O que acompanha |
| --- | --- | --- |
| Lucas Gomes | 1 · Vaga | Publicação, edição, arquivamento e exclusão de vagas |
| José Maria | 2 · Empresa | Páginas e perfil da empresa, painel empresarial |
| Rafael Almeida | 3 · Pessoa e candidatura | Cadastro, entrada, candidatura e conta |
| Matheus Padilha | 4 · Busca e números | Mural, filtros, contagens, arquivamento e desistência |

## Rodar na sua máquina

Precisa de Node.js 20.9 ou mais novo para desenvolvimento local. A Vercel está configurada para construir com Node.js 26.x. Os dados vêm da API compartilhada; não é necessário configurar banco local.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Abra `http://localhost:3000`. Gere um valor para `AUTH_SECRET` com o comando abaixo e coloque-o em `.env.local`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Esse segredo não deve ser enviado ao Git. Na Vercel, ele deve ser configurado como variável privada do projeto.

Para conferir os fluxos com as contas de exemplo da API, a senha é `leque1234`:

| E-mail | Papel | Empresa |
| --- | --- | --- |
| `ana@exemplo.com` | Empresa | Aurora Tech |
| `bruno@exemplo.com` | Empresa | Nuvem Rosa |
| `carla@exemplo.com` | Candidata | — |

Também é possível criar uma conta candidata em `/cadastro`.

## Regras de acesso

As verificações compartilhadas ficam em `lib/permissoes.ts`. As páginas usam essas regras para mostrar as ações disponíveis; cada Server Action volta a conferir a sessão e a autorização antes de chamar a API.

- Visitantes podem buscar e filtrar vagas abertas, ver detalhes e páginas de empresas.
- Só uma conta de empresa publica vagas, sempre vinculadas à empresa da sessão.
- Só quem publicou pode editar, arquivar, desarquivar ou apagar a própria vaga.
- O cadastro cria uma candidata. Só candidatas enviam candidatura, com nome e e-mail vindos da sessão.
- Cada candidata vê e desiste das próprias candidaturas. A conta é apagada pela sessão; se ainda houver vagas publicadas, a API recusa a exclusão.
- Cada conta empresarial edita o perfil da própria empresa.

## Decisões

1. Mantivemos um `FormularioDeVaga` compartilhado entre publicar e editar. Na edição, o identificador fica preso à Server Action com `.bind`; o texto vai por `PUT`, enquanto arquivar e desarquivar usam `PATCH`.
2. O slug da empresa vem da rota e fica preso à ação. Ele não é um campo editável, porque liga o perfil às vagas da empresa.
3. A API confere credenciais e grava as contas. O site guarda a sessão, não a senha; nas candidaturas, identidade e contato são obtidos da sessão, não do formulário.
4. Busca e filtros ficam nos `searchParams`, para que a URL possa ser compartilhada. As contagens vêm do endpoint `/numeros` da API e as ações atualizam as etiquetas de cache correspondentes.
5. As páginas de detalhe das vagas são geradas com `generateStaticParams`; `updateTag` invalida os dados depois de uma alteração, e os ids que surgirem depois do build continuam podendo ser renderizados sob demanda.

## O que quebrou no caminho

Depois que as telas passaram a usar a API compartilhada, o repositório ainda mantinha dependências, arquivos e instruções de banco local. Isso deixava a instalação e o README desalinhados com o caminho real dos dados. Nesta etapa, removemos essa configuração antiga e passamos a documentar apenas a API.

## O que ficou de fora

O projeto não inclui etapas de processo seletivo, mensagens, envio de currículo ou pagamentos. Também não adicionamos testes automatizados, CI, performance ou SEO técnico, que não fazem parte da avaliação desta etapa.

## Conferir antes da entrega

```bash
npm run lint
npm run build
git ls-files | grep -i env
git log --all --oneline -- .env .env.local
```

O histórico não deve conter `.env` ou `.env.local`, e o único arquivo de ambiente versionado é `.env.example`, sem valores secretos. A validação final das regras precisa ser feita no link publicado, usando visitante, candidata, empresa e tentativas de alterar ids pelo DevTools.
