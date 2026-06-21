# Gestão Financeira Pessoal

![Java](https://img.shields.io/badge/Java-17-orange?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3-brightgreen?logo=springboot)
![React](https://img.shields.io/badge/React-18-blue?logo=react)
![MySQL](https://img.shields.io/badge/MySQL-8-blue?logo=mysql)
![status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)

Aplicação web para controle de receitas e despesas pessoais, com dashboard de gastos por categoria. API REST em Java/Spring Boot, persistência em MySQL e front-end em React.

## Stack

| Camada | Tecnologia |
|---|---|
| Back-end | Java 17, Spring Boot 3, Spring Data JPA, Maven |
| Banco de dados | MySQL |
| Front-end | React, Vite, Recharts, Axios |

## Estrutura

```
financeiro/
├── backend/    API REST (Spring Boot, porta 8080)
└── frontend/   SPA (React + Vite, porta 5173)
```

No back-end, o pacote `com.financeiro.api` segue a separação padrão Spring:

```
model/        entidades JPA (Categoria, Transacao)
repository/   acesso a dados, incluindo queries de agregação para o dashboard
controller/   endpoints REST
dto/          objetos de resposta (resumo do dashboard)
```

## Rodando localmente

Pré-requisitos: JDK 17, Node 18+, MySQL rodando localmente.

```bash
# back-end
cd backend
mvn spring-boot:run

# front-end (em outro terminal)
cd frontend
npm install
npm run dev
```

A API sobe em `http://localhost:8080`, o front em `http://localhost:5173`.

Configurações de conexão com o banco ficam em `backend/src/main/resources/application.properties`.

## Endpoints principais

```
GET  /api/categorias
POST /api/categorias
GET  /api/transacoes?inicio=YYYY-MM-DD&fim=YYYY-MM-DD
POST /api/transacoes
GET  /api/dashboard/resumo
```

## Funcionalidades

- CRUD de categorias (nome, tipo, cor)
- CRUD de transações
- Dashboard com totais de receita, despesa e saldo
- Gráfico de despesas por categoria

Em aberto: filtro de período no dashboard, metas mensais, exportação em PDF, autenticação.
