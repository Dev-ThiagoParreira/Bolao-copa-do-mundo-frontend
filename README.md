# Bolão Copa — Front-end

Interface web do sistema de bolão da Copa do Mundo 2026.

**Repositório:** https://github.com/Dev-ThiagoParreira/Bolao-copa-do-mundo-frontend

**Back-end (repositório separado):** https://github.com/Dev-ThiagoParreira/Bolao-copa-do-mundo-backend

## Tecnologias

- React 19 + Vite
- React Router 7
- Axios
- Bootstrap 5

## Estrutura

```
src/
├── components/      # Layout, ComprovanteViewer
├── context/         # AuthContext, NotificationContext
├── data/            # gruposCopa.js (classificação estática)
├── pages/           # Login, Grupos, Chave, Campanhas, Ganhadores, etc.
├── routes/          # Rotas públicas e protegidas
├── services/        # api.js, resources.js
└── utils/           # campanhaJogo, imageBase64, pagamento
```

## Como executar

### Pré-requisitos

- Node.js 20+
- API rodando em `http://localhost:3333`

```bash
npm install
cp .env.example .env
npm run dev
```

Acesse: http://localhost:5173

### `.env`

```env
VITE_API_URL=http://localhost:3333/api
```

O back-end deve ter `FRONTEND_URL=http://localhost:5173` para o CORS.

## Usuários demo

| Perfil | E-mail | Senha |
|--------|--------|-------|
| Admin | admin@bolao.com | admin123 |
| Usuários | joao@, maria@, pedro@, ana@bolao.com | usuario123 |

## Telas e rotas

| Rota | Acesso | Descrição |
|------|--------|-----------|
| `/login` | Público | Login |
| `/register` | Público | Cadastro |
| `/esqueci-senha` | Público | Solicitar redefinição de senha |
| `/redefinir-senha` | Público | Nova senha com token |
| `/dashboard` | Logado | Resumo |
| `/grupos` | Logado | Classificação dos 12 grupos (A–L) |
| `/chave` | Logado | Mata-mata com placares e status |
| `/campanhas` | Logado | Apostar em jogos abertos |
| `/apostas` | Logado | Minhas apostas / validar (admin) |
| `/ganhadores` | Logado | Quem acertou cada confronto apurado |
| `/perfil` | Logado | Dados pessoais e alterar senha |
| `/admin/campanhas` | Admin | Cadastrar jogos |
| `/admin/usuarios` | Admin | Gerenciar usuários |

## Funcionalidades

- Autenticação JWT com persistência em `localStorage`
- Rotas protegidas (`ProtectedRoute`) e rotas só admin (`adminOnly`)
- Interceptor Axios injeta `Bearer` automaticamente
- Upload de comprovante PIX com compressão de imagem (canvas)
- Grupos da Copa (dados estáticos em `data/gruposCopa.js`)
- Chave do mata-mata integrada à API (placar, observação, status)
- Ganhadores por campanha apurada
- Alterar senha no perfil; fluxo esqueci senha com link demo em desenvolvimento

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |

## Build para produção

```bash
npm run build
```

Configure `VITE_API_URL` com a URL pública da API antes do build.
