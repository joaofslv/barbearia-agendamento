# 💈 Sistema de Agendamento para Barbearia

Projeto pessoal desenvolvido com o objetivo de estudar e praticar:

- Frontend
- Backend
- APIs REST
- PostgreSQL
- Integração entre sistemas
- Lógica de agendamento e disponibilidade

O sistema permite que clientes realizem agendamentos de serviços de barbearia de forma simples e moderna.

---

# 🚀 Tecnologias utilizadas

## Frontend
- HTML
- CSS
- JavaScript
- Flatpickr

## Backend
- Node.js
- Express

## Banco de Dados
- PostgreSQL

---

# 📸 Funcionalidades

- Listagem de serviços
- Seleção de data
- Horários disponíveis
- Bloqueio de conflitos de horário
- Agendamento integrado ao banco de dados
- Interface moderna e responsiva

---

# 📂 Estrutura do projeto

```bash
barbearia/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   └── node_modules/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

# ⚙️ Como iniciar o projeto

## 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

---

## 2. Entrar na pasta do projeto

```bash
cd barbearia
```

---

# 🐘 Configurar PostgreSQL

## Criar banco

Entre no PostgreSQL:

```bash
sudo -u postgres psql
```

---

Crie o banco:

```sql
CREATE DATABASE barbearia;
```

---

Entre no banco:

```sql
\c barbearia
```

---

# 📦 Criar tabelas

## Tabela de serviços

```sql
CREATE TABLE servicos (

  id SERIAL PRIMARY KEY,

  nome VARCHAR(100) NOT NULL UNIQUE,

  duracao INTEGER NOT NULL
);
```

---

## Inserir serviços

```sql
INSERT INTO servicos (nome, duracao)
VALUES
('Corte Tradicional', 60),
('Barba', 30),
('Corte + Barba', 90),
('Sobrancelha', 20);
```

---

## Tabela de agendamentos

```sql
CREATE TABLE agendamentos (

  id SERIAL PRIMARY KEY,

  cliente VARCHAR(100) NOT NULL,

  servico_id INTEGER REFERENCES servicos(id),

  data_hora TIMESTAMP NOT NULL,

  duracao INTEGER NOT NULL
);
```

---

# 🔧 Configurar backend

Entre na pasta backend:

```bash
cd backend
```

---

Instale as dependências:

```bash
npm install
```

---

# 🔑 Configurar conexão do banco

No arquivo:

```bash
backend/db.js
```

Altere:

```javascript
password: 'SUA_SENHA'
```

para a senha do seu PostgreSQL.

---

# ▶️ Iniciar backend

Ainda na pasta backend:

```bash
node server.js
```

Servidor rodando em:

```bash
http://localhost:3010
```

---

# 🌐 Iniciar frontend

Abra a pasta:

```bash
frontend/
```

E execute usando:
- Live Server
ou
- qualquer servidor local

O frontend irá consumir a API do backend automaticamente.

---

# 📚 Objetivo do projeto

Este projeto foi criado para aprendizado e evolução prática no desenvolvimento full stack.

Futuramente o sistema poderá receber:
- autenticação
- painel administrativo
- múltiplos barbeiros
- pagamentos online
- deploy em produção
- notificações
- integração com WhatsApp

---

# 👨‍💻 Autor

Desenvolvido por João Silva.