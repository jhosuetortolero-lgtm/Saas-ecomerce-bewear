<h1 align="center">BEWEAR</h1>

<p align="center">
  E-commerce de moda full stack — catálogo, carrinho, endereços de entrega,
  checkout com Stripe e histórico de pedidos.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15.4-000000?style=flat-square&logo=next.js&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-Drizzle-4169E1?style=flat-square&logo=postgresql&logoColor=white">
  <img alt="Stripe" src="https://img.shields.io/badge/Stripe-Checkout-635BFF?style=flat-square&logo=stripe&logoColor=white">
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
</p>

<p align="center">
  <a href="https://jhosuetortolero-lgtm.github.io/Saas-ecomerce-bewear/"><b>Ver a página do projeto</b></a>
</p>

---

## Sobre

BEWEAR é uma loja de roupas e acessórios construída com o **App Router** do Next.js 15.
Toda a escrita de dados passa por **Server Actions** e o estado de servidor no cliente é
gerenciado com **TanStack Query**, mantendo carrinho e endereços sempre sincronizados.

> Projeto de estudo, desenvolvido durante o bootcamp full stack de
> [Felipe Rocha](https://github.com/felipemotarocha). Veja os [créditos](#créditos).

## Funcionalidades

| | |
| --- | --- |
| 🛍️ **Catálogo** | Produtos com múltiplas variantes (cor), navegação por categoria e troca de variante na página do produto |
| 🔐 **Autenticação** | Cadastro e login com e-mail/senha via Better Auth, com sessão em banco. Google OAuth opcional |
| 🛒 **Carrinho** | Sheet lateral com aumentar/diminuir quantidade, remover item e subtotal em tempo real |
| 📍 **Entrega** | Cadastro de endereço com máscaras de CPF, celular e CEP; seleção do endereço vinculado ao carrinho |
| 💳 **Checkout** | Sessão de pagamento no Stripe Checkout e webhook que confirma o pedido |
| 📦 **Pedidos** | Histórico com status (pendente, pago, cancelado), itens e valores |

## Stack

- **[Next.js 15](https://nextjs.org)** (App Router, Server Actions) + **React 19**
- **[TypeScript](https://www.typescriptlang.org)**
- **[Drizzle ORM](https://orm.drizzle.team)** + **PostgreSQL**
- **[Better Auth](https://better-auth.com)** — autenticação e sessões
- **[Stripe](https://stripe.com)** — checkout e webhooks
- **[TanStack Query](https://tanstack.com/query)** — cache e sincronização no cliente
- **[Tailwind CSS 4](https://tailwindcss.com)** + **[shadcn/ui](https://ui.shadcn.com)**
- **[React Hook Form](https://react-hook-form.com)** + **[Zod](https://zod.dev)** — formulários e validação

## Rodando localmente

Você precisa de **Node.js 20+** e de um **PostgreSQL**. Se não tiver um banco à mão,
o projeto já vem com um Postgres local embutido (PGlite) — não precisa de Docker.

```bash
git clone https://github.com/jhosuetortolero-lgtm/Saas-ecomerce-bewear.git
cd Saas-ecomerce-bewear
npm install

cp .env.example .env        # ajuste as variáveis

# 1) banco local — deixe rodando em um terminal separado
npm run db:start

# 2) cria as tabelas e popula o catálogo
npm run db:push
npm run db:seed

# 3) a aplicação
npm run dev
```

Acesse **http://localhost:3000**.

> **Já tem um Postgres?** (Neon, Supabase, Docker, local)
> Aponte a `DATABASE_URL` do `.env` para ele e pule o `npm run db:start`.

### Testando o pagamento

O checkout só conclui com as chaves do Stripe preenchidas no `.env`. Para receber a
confirmação de pagamento em desenvolvimento, escute o webhook:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Use o cartão de teste `4242 4242 4242 4242`, qualquer data futura e qualquer CVC.

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
| --- | :---: | --- |
| `DATABASE_URL` | ✅ | String de conexão do PostgreSQL |
| `BETTER_AUTH_SECRET` | ✅ | Chave usada para assinar as sessões |
| `BETTER_AUTH_URL` | ✅ | URL da aplicação (ex.: `http://localhost:3000`) |
| `NEXT_PUBLIC_APP_URL` | ✅ | URL pública, usada nos redirects do Stripe |
| `GOOGLE_CLIENT_ID` | — | Login com Google. Sem ela, só e-mail/senha |
| `GOOGLE_CLIENT_SECRET` | — | Login com Google |
| `STRIPE_SECRET_KEY` | — | Necessária para criar a sessão de checkout |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | — | Necessária para redirecionar ao checkout |
| `STRIPE_WEBHOOK_SECRET` | — | Valida o webhook que marca o pedido como pago |

## Scripts

| Script | Descrição |
| --- | --- |
| `npm run dev` | Sobe a aplicação em modo desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Sobe o build de produção |
| `npm run db:start` | Sobe o Postgres local (PGlite) na porta 5433 |
| `npm run db:push` | Aplica o schema do Drizzle no banco |
| `npm run db:seed` | Popula categorias, produtos e variantes |
| `npm run db:studio` | Abre o Drizzle Studio |
| `npm run lint` | Roda o ESLint |

## Estrutura

```
src/
├── actions/       # Server Actions (carrinho, endereços, pedidos, checkout)
├── app/           # Rotas do App Router
│   ├── api/       # Handlers do Better Auth e webhook do Stripe
│   ├── authentication/
│   ├── cart/      # identificação → confirmação
│   ├── category/[slug]/
│   ├── checkout/
│   ├── my-orders/
│   └── product-variant/[slug]/
├── components/
│   ├── common/    # header, carrinho, listagem de produtos, footer
│   └── ui/        # shadcn/ui
├── db/            # schema e seed do Drizzle
├── hooks/         # queries e mutations do TanStack Query
├── lib/           # configuração do Better Auth
└── providers/     # provider do React Query
```

## Fluxo de compra

```
Catálogo → Produto → Carrinho → Identificação → Confirmação → Stripe → Webhook → Pedido pago
```

O pedido é criado em uma **transação** antes de ir para o Stripe: o carrinho é
esvaziado e o pedido nasce com status `pending`. O webhook
`checkout.session.completed` é quem promove o pedido para `paid`.

## Deploy

O app precisa de um servidor Node e de um PostgreSQL, então a
[Vercel](https://vercel.com) (com Neon ou Supabase) é o caminho mais direto.
Não esqueça de apontar o webhook do Stripe para `https://SEU-DOMINIO/api/stripe/webhook`
e de preencher as variáveis de ambiente.

## Créditos

A aplicação foi construída acompanhando o bootcamp full stack de
**[Felipe Rocha](https://github.com/felipemotarocha)**, autor da maior parte dos
commits deste repositório — todo o núcleo do e-commerce (catálogo, carrinho,
endereços, pedidos e a integração com o Stripe) vem do curso.

Sobre essa base, este repositório recebeu:

- correção de bugs no carrinho, nos pedidos e na navegação — entre eles um filtro
  de carrinho que usava `&&` entre condições SQL, um redirect para uma rota
  inexistente e uma dependência ausente que quebrava a página de pedidos
- fallback para quando a `DATABASE_URL` não está configurada, sem abrir mão da
  tipagem do schema
- banco local embutido (PGlite) e os scripts `db:start`, `db:push`, `db:seed`,
  para rodar o projeto sem depender de Docker ou de um Postgres na nuvem
- esta documentação e a [página de apresentação](https://jhosuetortolero-lgtm.github.io/Saas-ecomerce-bewear/)

---

<p align="center">
  Projeto de estudo — as imagens de produto são apenas ilustrativas.
</p>
