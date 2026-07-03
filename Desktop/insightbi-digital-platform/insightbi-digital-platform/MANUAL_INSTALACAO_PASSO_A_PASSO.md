# Manual de Instalação — Site InsightBI Livros MVP

Este manual guia você do zero até colocar o site no ar usando Vercel, Supabase e Mercado Pago.

## 1. O que você precisa criar antes

- Conta no GitHub: https://github.com
- Conta na Vercel: https://vercel.com
- Conta no Supabase: https://supabase.com
- Conta no Mercado Pago Developers: https://www.mercadopago.com.br/developers
- Node.js instalado no computador: https://nodejs.org
- VS Code instalado: https://code.visualstudio.com

## 2. Abrir o projeto no computador

1. Baixe o arquivo `insightbi-livros-mvp.zip`.
2. Extraia o ZIP.
3. Abra a pasta `insightbi-livros` no VS Code.
4. Abra o terminal dentro do VS Code.
5. Execute:

```bash
npm install
```

6. Depois execute:

```bash
npm run dev
```

7. Acesse no navegador:

```text
http://localhost:3000
```

Se abrir o site, a primeira parte está funcionando.

## 3. Configurar o Supabase

1. Entre em https://supabase.com
2. Clique em New Project.
3. Escolha um nome, por exemplo: `insightbi-livros`.
4. Crie uma senha forte para o banco.
5. Aguarde o projeto ser criado.
6. Vá em SQL Editor.
7. Abra no projeto a pasta `supabase`.
8. Copie todo o conteúdo do arquivo `schema.sql`.
9. Cole no SQL Editor do Supabase.
10. Clique em Run.

Isso criará as tabelas básicas de produtos, pedidos e downloads.

## 4. Pegar as chaves do Supabase

No Supabase:

1. Vá em Project Settings.
2. Clique em API.
3. Copie:
   - Project URL
   - anon public key
   - service_role key

No projeto, copie o arquivo `.env.example` e renomeie para `.env.local`.

Preencha assim:

```env
NEXT_PUBLIC_SUPABASE_URL=cole_aqui_o_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=cole_aqui_o_anon_key
SUPABASE_SERVICE_ROLE_KEY=cole_aqui_o_service_role_key
MERCADO_PAGO_ACCESS_TOKEN=cole_aqui_o_token_do_mercado_pago
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Atenção: não envie o arquivo `.env.local` para ninguém.

## 5. Configurar Mercado Pago

1. Acesse https://www.mercadopago.com.br/developers
2. Entre com sua conta Mercado Pago.
3. Vá em Suas integrações / Credenciais.
4. Pegue primeiro as credenciais de teste.
5. Copie o Access Token.
6. Cole no `.env.local` em:

```env
MERCADO_PAGO_ACCESS_TOKEN=seu_access_token
```

## 6. Testar o pagamento localmente

1. Rode o projeto:

```bash
npm run dev
```

2. Acesse:

```text
http://localhost:3000/livros
```

3. Abra um produto.
4. Clique em comprar.
5. O site deve criar o checkout do Mercado Pago.

## 7. Subir o projeto para o GitHub

1. Crie um repositório no GitHub chamado `insightbi-livros`.
2. No terminal, dentro da pasta do projeto, execute:

```bash
git init
git add .
git commit -m "primeira versao insightbi livros"
git branch -M main
git remote add origin LINK_DO_REPOSITORIO_GITHUB
git push -u origin main
```

Substitua `LINK_DO_REPOSITORIO_GITHUB` pelo link do seu repositório.

## 8. Publicar na Vercel

1. Entre em https://vercel.com
2. Clique em Add New Project.
3. Importe o repositório `insightbi-livros` do GitHub.
4. Antes de publicar, adicione as variáveis de ambiente:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
MERCADO_PAGO_ACCESS_TOKEN=...
NEXT_PUBLIC_SITE_URL=https://seu-site.vercel.app
```

5. Clique em Deploy.

Quando terminar, a Vercel mostrará o link do site.

## 9. Configurar webhook do Mercado Pago

Depois que o site estiver publicado:

1. Copie o endereço final do site na Vercel.
2. No Mercado Pago Developers, vá em Webhooks.
3. Cadastre esta URL:

```text
https://seu-site.vercel.app/api/webhooks/mercadopago
```

4. Marque eventos de pagamento, especialmente `payment`.
5. Salve.

## 10. Trocar para credenciais reais

Quando tudo estiver testado:

1. No Mercado Pago Developers, vá em credenciais de produção.
2. Copie o Access Token real.
3. Na Vercel, vá em Settings > Environment Variables.
4. Troque `MERCADO_PAGO_ACCESS_TOKEN` pelo token real.
5. Faça novo Deploy.

## 11. Colocar domínio próprio

1. Compre ou use um domínio, por exemplo:

```text
insightbisolutions.com.br
```

2. Na Vercel, vá em Project > Settings > Domains.
3. Adicione o domínio.
4. A Vercel mostrará os registros DNS.
5. Configure esses registros onde o domínio foi comprado.
6. Aguarde a propagação.

## 12. Próximos ajustes recomendados

- Substituir capas SVG por capas reais dos livros.
- Subir os PDFs finais dos livros em storage privado.
- Criar login real com Supabase Auth.
- Melhorar o painel administrativo.
- Configurar e-mail automático após compra.
- Configurar Google Analytics, Meta Pixel e Search Console.
- Criar páginas de venda com copy profissional para cada livro.

