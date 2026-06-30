# Bolão Copa — Front-end

Interface web do sistema de bolão da Copa do Mundo.

**Repositório:** `https://github.com/Dev-ThiagoParreira/Bolao-copa-do-mundo-frontend`

**Back-end (repositório separado):** `https://github.com/Dev-ThiagoParreira/Bolao-copa-do-mundo-backend`

## Tecnologias

- React 19 + Vite
- React Router
- Axios
- Bootstrap 5

## Estrutura

```
src/
├── components/      # Layout, ComprovanteViewer
├── context/       # Auth, notificações
├── pages/           # Login, Campanhas, Apostas, Admin
├── routes/          # Rotas públicas e protegidas
├── services/        # Chamadas à API
└── utils/           # Helpers de jogo, pagamento, imagem
```

## Como executar

### Pré-requisitos

- Node.js 20+
- API back-end rodando em `http://localhost:3333`

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar ambiente

```bash
cp .env.example .env
```

Conteúdo padrão:

```env
VITE_API_URL=http://localhost:3333/api
```

### 3. Rodar aplicação

```bash
npm run dev
```

Acesse: `http://localhost:5173`

## Integração com a API

O front consome a API via `VITE_API_URL`. Em desenvolvimento, o Vite também pode usar proxy para `/api` (ver `vite.config.js`).

Certifique-se de que o back-end está com `FRONTEND_URL=http://localhost:5173` no `.env` para o CORS funcionar.

## Usuários demo

| Perfil | E-mail | Senha |
|--------|--------|-------|
| Admin | admin@bolao.com | admin123 |
| Usuário | joao@bolao.com | usuario123 |

## Funcionalidades

- Login, cadastro e logout
- Rotas protegidas por JWT
- Criação de jogos (admin) com opções vitória/empate/derrota
- Apostas com upload de comprovante PIX (base64)
- Validação manual de apostas pelo admin
- Perfil do usuário
- Mensagens de sucesso e erro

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
