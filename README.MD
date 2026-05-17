# 💈 Sistema de Agendamento para Barbearia

Projeto pessoal desenvolvido com o objetivo de estudar e praticar:

* Frontend
* Backend
* APIs REST
* PostgreSQL
* Integração entre sistemas
* CRUD completo
* Painel administrativo
* Lógica de agendamento e disponibilidade
* Organização full stack
* Consumo de APIs
* Manipulação de banco de dados

O sistema permite que clientes realizem agendamentos de serviços de barbearia de forma simples, moderna e integrada ao banco de dados.

Além disso, o projeto agora possui um painel administrativo para gerenciamento completo dos agendamentos e serviços.

---

# 🚀 Tecnologias utilizadas

## Frontend

* HTML
* CSS
* JavaScript
* Flatpickr

## Backend

* Node.js
* Express

## Banco de Dados

* PostgreSQL

## Ferramentas

* Live Server
* Postman
* Thunder Client

---

# 📸 Funcionalidades

## Área do Cliente

* Listagem de serviços
* Seleção de data
* Horários disponíveis
* Bloqueio inteligente de conflitos
* Agendamento integrado ao PostgreSQL
* Interface moderna e responsiva
* Seleção visual de horários
* Calendário interativo
* Atualização automática de disponibilidade

---

## Painel Administrativo

* Visualização completa dos agendamentos
* Dashboard administrativo
* Controle de status:

  * agendado
  * concluído
  * cancelado
* Exclusão de agendamentos
* Remarcação de horários
* Edição de clientes
* Controle de faturamento
* Listagem em tempo real
* Interface premium dark mode

---

## Serviços

* Cadastro de serviços
* Edição de serviços
* Exclusão de serviços
* Controle de duração
* Controle de preços

---

## Backend / API

* API REST completa
* Rotas GET
* Rotas POST
* Rotas PUT
* Rotas DELETE
* Integração frontend/backend
* Controle de disponibilidade
* Verificação automática de conflitos
* Persistência de dados no PostgreSQL

---

# 📂 Estrutura do projeto

```text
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
│   ├── script.js
│   │
│   ├── admin.html
│   ├── admin.css
│   └── admin.js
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

## Entrar no PostgreSQL

```bash
sudo -u postgres psql
```

---

## Criar banco

```sql
CREATE DATABASE barbearia;
```

---

## Entrar no banco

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

  duracao INTEGER NOT NULL,

  preco NUMERIC(10,2)
);
```

---

## Inserir serviços

```sql
INSERT INTO servicos
(nome, duracao, preco)

VALUES
('Corte Tradicional', 60, 40),
('Barba', 30, 30),
('Corte + Barba', 90, 70),
('Sobrancelha', 20, 20);
```

---

## Tabela de agendamentos

```sql
CREATE TABLE agendamentos (

  id SERIAL PRIMARY KEY,

  cliente VARCHAR(100) NOT NULL,

  servico_id INTEGER REFERENCES servicos(id),

  data_hora TIMESTAMP NOT NULL,

  duracao INTEGER NOT NULL,

  status VARCHAR(20)
  DEFAULT 'agendado'
);
```

---

# 🔧 Configurar backend

## Entrar na pasta backend

```bash
cd backend
```

---

## Instalar dependências

```bash
npm install
```

---

# 🔑 Configurar conexão do banco

No arquivo:

```text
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

ou:

```bash
npx nodemon server.js
```

Servidor rodando em:

```text
http://localhost:3010
```

---

# 🌐 Iniciar frontend

Abra a pasta:

```text
frontend/
```

E execute usando:

* Live Server
* ou qualquer servidor local

---

# 👤 Área do Cliente

Abra:

```text
index.html
```

Funcionalidades disponíveis:

* Agendar horário
* Selecionar serviço
* Escolher data
* Escolher horário disponível

---

# 🛠️ Painel Administrativo

Abra:

```text
admin.html
```

Funcionalidades disponíveis:

* Visualizar clientes
* Editar agendamentos
* Alterar horários
* Alterar status
* Excluir agendamentos
* Visualizar faturamento
* Gerenciar serviços

---

# 📡 Rotas da API

## Serviços

### Buscar serviços

```http
GET /servicos
```

### Criar serviço

```http
POST /servicos
```

### Editar serviço

```http
PUT /servicos/:id
```

### Excluir serviço

```http
DELETE /servicos/:id
```

---

## Agendamentos

### Buscar agendamentos

```http
GET /agendamentos
```

### Criar agendamento

```http
POST /agendamentos
```

### Editar agendamento

```http
PUT /agendamentos/:id
```

### Excluir agendamento

```http
DELETE /agendamentos/:id
```

---

# 🧪 Testes da API

O backend pode ser testado utilizando:

* Postman
* Thunder Client
* Insomnia

Exemplo de rota:

```text
http://localhost:3010/agendamentos
```

---

# 📚 Objetivo do projeto

Este projeto foi criado para aprendizado e evolução prática no desenvolvimento full stack.

O foco principal do sistema é consolidar conhecimentos em:

* desenvolvimento frontend
* desenvolvimento backend
* PostgreSQL
* APIs REST
* lógica de negócio
* integração de sistemas
* arquitetura de aplicações
* CRUD completo
* manipulação de datas e horários

---

# 🔮 Futuras melhorias

* autenticação JWT
* múltiplos barbeiros
* calendário visual
* drag and drop nos horários
* integração com WhatsApp
* pagamentos online
* upload de imagens
* dashboard financeiro avançado
* deploy em produção
* responsividade avançada

---

# 👨‍💻 Autor

Desenvolvido por João Gabriel.
