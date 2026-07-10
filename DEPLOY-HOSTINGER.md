# Deploy na Hostinger (Cloud Node.js)

## Serviços necessários (todos gratuitos no tier básico)

| Serviço | Usado para | Onde criar |
|---|---|---|
| Supabase | Banco de dados PostgreSQL | supabase.com |
| Upstash | Redis (cache/rate limit) | upstash.com |
| Cloudflare R2 | Armazenamento de arquivos | cloudflare.com |
| Resend | Envio de e-mails | resend.com |

---

## Passo 1 — Supabase (Banco de dados)

1. Acesse https://supabase.com e crie um projeto
2. Em **Settings → Database**, copie a **Connection string** (modo `Transaction` para pooling)
3. Copie também a **Direct connection string** (para migrações)
4. Guarde as duas strings

---

## Passo 2 — Upstash Redis

1. Acesse https://upstash.com e crie um banco Redis
2. Copie o `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`

---

## Passo 3 — Cloudflare R2

1. Acesse https://dash.cloudflare.com → **R2 Object Storage**
2. Crie um bucket (ex: `papermark-docs`)
3. Em **Manage R2 API Tokens**, crie um token com permissão de leitura/escrita
4. Guarde:
   - Account ID (visível na URL ou no painel R2)
   - Access Key ID
   - Secret Access Key
   - Nome do bucket

---

## Passo 4 — Variáveis de ambiente (Hostinger Panel)

No painel da Hostinger, vá em **Node.js → Environment Variables** e adicione:

```env
# Database (Supabase)
DATABASE_URL="postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

# Auth
NEXTAUTH_URL="https://seu-dominio.com"
NEXTAUTH_SECRET="gere-com-openssl-rand-base64-32"

# Email (Resend)
RESEND_API_KEY="re_XXXXXXXX"
RESEND_FROM_EMAIL="noreply@seu-dominio.com"
RESEND_AUDIENCE_ID=""

# Redis (Upstash)
UPSTASH_REDIS_REST_URL="https://XXXX.upstash.io"
UPSTASH_REDIS_REST_TOKEN="XXXXX"
UPSTASH_REDIS_REST_LOCKER_URL="https://XXXX.upstash.io"
UPSTASH_REDIS_REST_LOCKER_TOKEN="XXXXX"

# Storage (Cloudflare R2)
NEXT_PUBLIC_UPLOAD_TRANSPORT="s3"
NEXT_PRIVATE_UPLOAD_ENDPOINT="https://[ACCOUNT_ID].r2.cloudflarestorage.com"
NEXT_PRIVATE_UPLOAD_REGION="auto"
NEXT_PRIVATE_UPLOAD_BUCKET="papermark-docs"
NEXT_PRIVATE_UPLOAD_ACCESS_KEY_ID="[R2_ACCESS_KEY_ID]"
NEXT_PRIVATE_UPLOAD_SECRET_ACCESS_KEY="[R2_SECRET_ACCESS_KEY]"
NEXT_PRIVATE_UPLOAD_DISTRIBUTION_HOST="pub-[ID].r2.dev"

# App
NEXT_PUBLIC_BASE_URL="https://seu-dominio.com"
NEXT_PUBLIC_MARKETING_URL="https://seu-dominio.com"
NODE_ENV="production"
```

---

## Passo 5 — Configurar o app na Hostinger

1. No painel, vá em **Websites → seu site → Node.js**
2. Configure:
   - **Node.js version**: 20 ou 22
   - **Entry point**: `server.js` (ou use o comando abaixo)
   - **Build command**: `npm install && npm run build`
   - **Start command**: `npm start`

---

## Passo 6 — Executar migrações do banco

Após o primeiro deploy, via SSH na Hostinger execute:

```bash
npx prisma migrate deploy
```

---

## Passo 7 — Domínio e SSL

1. Aponte seu domínio para o IP do servidor Hostinger
2. Ative o SSL gratuito no painel da Hostinger
3. Atualize `NEXTAUTH_URL` e `NEXT_PUBLIC_BASE_URL` com o domínio final
