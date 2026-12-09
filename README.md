# Leque de Vagas

Mural acadêmico de oportunidades em tecnologia para pessoas em transição de carreira. O projeto acompanha o curso de Introdução ao Next.js e, neste estado, inclui as aulas até o módulo 8: autenticação e autorização no módulo 7, Tailwind CSS 4 e melhorias de acessibilidade no módulo 8.

## Rodar localmente

Requisitos: Node.js 20 ou superior.

```bash
npm ci
npx prisma migrate dev
npx prisma db seed
npm run dev
```

O site abre em `http://localhost:3000`. O Prisma usa SQLite local (`DATABASE_URL="file:./dev.db"`). O `AUTH_SECRET` deve ficar no `.env.local` e também ser configurado como variável privada na Vercel. Gere um valor local com:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

O `.env`, `.env.local` e os arquivos SQLite estão ignorados pelo Git.

### Contas de demonstração

O seed cria três contas com a senha `leque1234`:

| E-mail | Papel | Empresa |
| --- | --- | --- |
| `ana@exemplo.com` | Empresa | Aurora Tech |
| `bruno@exemplo.com` | Empresa | Nuvem Rosa |
| `carla@exemplo.com` | Candidata | — |

## Verificações

```bash
npm run build
npm run lint
```

## Design do projeto

Os nomes dos tokens ficam no `@theme` de `app/globals.css`. Os valores são alternados por `prefers-color-scheme`, sem leitura de cookies.

| Token | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| `fundo` | `#ffffff` | `#09090b` | Fundo da página |
| `superficie` | `#f4f4f5` | `#18181b` | Campos e cartões |
| `borda` | `#e4e4e7` | `#27272a` | Separadores e contornos decorativos |
| `borda-campo` | `#71717a` | `#71717a` | Contorno de campos |
| `principal` | `#18181b` | `#fafafa` | Texto e ação principal |
| `suave` | `#52525b` | `#a1a1aa` | Texto auxiliar |
| `sucesso` | `#166534` | `#bbf7d0` | Texto de sucesso |
| `sucesso-fundo` | `#dcfce7` | `#14532d` | Fundo de sucesso |
| `erro` | `#be123c` | `#fda4af` | Erros |
| `foco` | `#6d28d9` | `#a78bfa` | Indicador de foco e seleção |

## Permissões

A matriz de autorização está em [PERMISSOES.md](./PERMISSOES.md), e as verificações usadas pelas páginas e Server Actions ficam em `lib/permissoes.ts`.

## Informações da equipe e publicação

- Integrantes e a frente de cada pessoa: **preencher pela equipe**.
- Link da versão publicada na Vercel: **preencher pela equipe**.
- Decisões e pontos em aberto: **escrever em conjunto com as palavras da equipe**.

## Estado de integração

A branch local `modulo_9` está migrando as leituras e gravações de vagas, empresas, contas e candidaturas para a API compartilhada. O nome da equipe na API é `leque-de-vagas`; a documentação fica em [Manual da API do Leque de Vagas](https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/docs). O pacote e os arquivos do Prisma permanecem no repositório nesta etapa, mas as páginas e ações do módulo 9 não devem consultar esse banco local.
