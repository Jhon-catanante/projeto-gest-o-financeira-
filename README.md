# Gestão Financeira Pessoal

![Java](https://img.shields.io/badge/Java-17-orange?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3-brightgreen?logo=springboot)
![React](https://img.shields.io/badge/React-18-blue?logo=react)
![MySQL](https://img.shields.io/badge/MySQL-8-blue?logo=mysql)
![status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)

Aplicação web full stack para controle de receitas e despesas pessoais, com dashboard de gastos
por categoria.

## Sobre

Comecei este projeto para praticar a integração completa entre back-end e front-end: uma API REST
em Java com Spring Boot, persistência em MySQL e uma SPA em React consumindo essa API. O domínio
de finanças pessoais foi escolhido por exigir consultas de agregação reais (totais por período e por
categoria), e não apenas CRUD.

## Funcionalidades

- Cadastro de categorias com nome, tipo (receita ou despesa) e cor.
- Cadastro de transações.
- Dashboard com total de receitas, despesas e saldo.
- Gráfico de despesas por categoria.

## Stack

| Camada | Tecnologia |
|---|---|
| Back-end | Java 17, Spring Boot 3, Spring Data JPA, Maven |
| Banco de dados | MySQL |
| Front-end | React, Vite, Recharts, Axios |

## Arquitetura

```
backend/    API REST (Spring Boot, porta 8080)
frontend/   SPA (React + Vite, porta 5173)
```

No back-end, organizei o pacote `com.financeiro.api` em camadas:

```
model/        entidades JPA (Categoria, Transacao)
repository/   acesso a dados, incluindo as consultas de agregação do dashboard
controller/   endpoints REST
dto/          objetos de resposta do resumo do dashboard
```

### Endpoints principais

```
GET  /api/categorias
POST /api/categorias
GET  /api/transacoes?inicio=YYYY-MM-DD&fim=YYYY-MM-DD
POST /api/transacoes
GET  /api/dashboard/resumo
```

## Execução local

Requer JDK 17, Node 18+ e MySQL. A conexão com o banco fica em
`backend/src/main/resources/application.properties`.

```bash
cd backend && mvn spring-boot:run     # API em http://localhost:8080
cd frontend && npm install && npm run dev   # front em http://localhost:5173
```

## Próximos passos

- Filtro de período no dashboard
- Metas mensais por categoria
- Exportação de relatório em PDF
- Autenticação

## Autor

**João Victor Catanante**: [GitHub](https://github.com/Jhon-catanante)
