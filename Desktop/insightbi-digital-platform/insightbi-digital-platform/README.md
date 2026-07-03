# InsightBI Livros — MVP de loja digital

Projeto inicial em Next.js para vender livros, e-books, revistas e materiais digitais com Mercado Pago e Supabase.

## O que já vem pronto

- Página inicial profissional
- Página de listagem de livros
- Página individual de cada produto
- Checkout Mercado Pago preparado
- Webhook para registrar pagamento aprovado
- Área Meus Livros inicial
- Painel administrativo inicial
- SQL do banco Supabase
- Produtos de exemplo: Engenharia de Prompt, O Crente Automático e Revista Executiva InsightBI

## Como rodar localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra: http://localhost:3000

## Configurar Mercado Pago

1. Entre na sua conta Mercado Pago.
2. Acesse Desenvolvedores / Credenciais.
3. Copie o Access Token.
4. Cole no `.env.local`:

```env
MERCADO_PAGO_ACCESS_TOKEN=seu_access_token
MERCADO_PAGO_PUBLIC_KEY=sua_public_key
NEXT_PUBLIC_SITE_URL=https://seudominio.com.br
```

## Configurar Supabase

1. Crie um projeto no Supabase.
2. Vá em SQL Editor.
3. Execute o arquivo `supabase/schema.sql`.
4. Crie um bucket privado chamado `ebooks`.
5. Suba seus arquivos PDF no bucket.
6. Configure no `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_anon_key
SUPABASE_SERVICE_ROLE_KEY=sua_service_role_key
```

## Publicar na Vercel

1. Suba este projeto para o GitHub.
2. Entre na Vercel.
3. Importe o repositório.
4. Configure as variáveis de ambiente.
5. Publique.

## Próximos ajustes recomendados

- Conectar login real com Supabase Auth.
- Proteger `/admin` por e-mail administrador.
- Gerar links assinados de download no Supabase Storage.
- Criar cadastro de produtos direto pelo painel.
- Adicionar Meta Pixel, Google Analytics e e-mail marketing.
