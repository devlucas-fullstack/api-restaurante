# API Restaurante

API simples para gerenciar produtos, mesas, sessões de mesa e pedidos.

## Tecnologias
- Node.js + TypeScript
- Express
- Knex + SQLite
- Zod (validação)

## Scripts
- Instalar dependências:
  ```sh
  npm install
  ```
- Rodar migrações:
  ```sh
  npm run knex -- migrate:latest --knexfile knexfile.ts
  ```
- Rodar seeds:
  ```sh
  npm run knex -- seed:run --knexfile knexfile.ts
  ```
- Iniciar servidor em modo dev:
  ```sh
  npm start
  ```

## Endpoints principais
- Produtos
  - GET /products — lista produtos ([src/routes/products-router.ts](src/routes/products-router.ts)) — controlador: [`ProductsController`](src/controllers/products-controller.ts)
  - POST /products — cria produto — [`ProductsController`](src/controllers/products-controller.ts)
  - PUT /products/:id — atualiza produto — [`ProductsController`](src/controllers/products-controller.ts)
  - DELETE /products/:id — remove produto — [`ProductsController`](src/controllers/products-controller.ts)

- Mesas
  - GET /tables — lista mesas ([src/routes/tables-router.ts](src/routes/tables-router.ts)) — controlador: [`TablesController`](src/controllers/tables-controller.ts)

- Sessões de mesa
  - POST /tables-sessions — abre sessão ([src/routes/tables-sessions-router.ts](src/routes/tables-sessions-router.ts)) — controlador: [`TablesSessionsController`](src/controllers/tables-sessions-controller.ts)
  - GET /tables-sessions — lista sessões — [`TablesSessionsController`](src/controllers/tables-sessions-controller.ts)
  - PATCH /tables-sessions/:id — fecha sessão — [`TablesSessionsController`](src/controllers/tables-sessions-controller.ts)

- Pedidos
  - POST /orders — cria pedido ([src/routes/orders-routes.ts](src/routes/orders-routes.ts)) — controlador: [`OrdersController`](src/controllers/orders-controller.ts)
  - GET /orders/table-session/:table_session_id — lista pedidos de uma sessão — [`OrdersController`](src/controllers/orders-controller.ts)
  - GET /orders/table-session/:table_session_id/total — total e quantidade — [`OrdersController`](src/controllers/orders-controller.ts)

A entrada das rotas principais está em [`routes`](src/routes/index.ts) e o servidor roda em [src/server.ts](src/server.ts).

## Estrutura do projeto (arquivos principais)
- [package.json](package.json)
- [tsconfig.json](tsconfig.json)
- [knexfile.ts](knexfile.ts)
- [src/server.ts](src/server.ts)
- [src/routes/index.ts](src/routes/index.ts) (exporta: [`routes`](src/routes/index.ts))
- [src/routes/products-router.ts](src/routes/products-router.ts)
- [src/routes/tables-router.ts](src/routes/tables-router.ts)
- [src/routes/tables-sessions-router.ts](src/routes/tables-sessions-router.ts)
- [src/routes/orders-routes.ts](src/routes/orders-routes.ts)
- [src/controllers/products-controller.ts](src/controllers/products-controller.ts) (classe: [`ProductsController`](src/controllers/products-controller.ts))
- [src/controllers/tables-controller.ts](src/controllers/tables-controller.ts) (classe: [`TablesController`](src/controllers/tables-controller.ts))
- [src/controllers/tables-sessions-controller.ts](src/controllers/tables-sessions-controller.ts) (classe: [`TablesSessionsController`](src/controllers/tables-sessions-controller.ts))
- [src/controllers/orders-controller.ts](src/controllers/orders-controller.ts) (classe: [`OrdersController`](src/controllers/orders-controller.ts))
- [src/database/knex.ts](src/database/knex.ts) (exporta: [`db`](src/database/knex.ts))
- Migrations:
  - [src/database/migrations/20251120211539_create-products.ts](src/database/migrations/20251120211539_create-products.ts)
  - [src/database/migrations/20251125192502_create_tables.ts](src/database/migrations/20251125192502_create_tables.ts)
  - [src/database/migrations/20251125200504_create_tables_sessions.ts](src/database/migrations/20251125200504_create_tables_sessions.ts)
  - [src/database/migrations/20251126221142_create_orders.ts](src/database/migrations/20251126221142_create_orders.ts)
- Seeds:
  - [src/database/seeds/insert_products.ts](src/database/seeds/insert_products.ts)
  - [src/database/seeds/insert_tables.ts](src/database/seeds/insert_tables.ts)
- Tipos:
  - [src/types/products-repository.d.ts](src/types/products-repository.d.ts)
  - [src/types/tables-repository.d.ts](src/types/tables-repository.d.ts)
  - [src/types/tables-sessions-repository.d.ts](src/types/tables-sessions-repository.d.ts)
  - [src/types/orders-respository.d.ts](src/types/orders-respository.d.ts)
- Utilitários / Middlewares:
  - [src/utils/appError.ts](src/utils/appError.ts) (classe: [`AppError`](src/utils/appError.ts))
  - [src/middlewares/error-handling.ts](src/middlewares/error-handling.ts)

## Notas
- Validações com Zod presentes nos controllers.
- Erros tratados pelo middleware [src/middlewares/error-handling.ts](src/middlewares/error-handling.ts).
- Banco usado: SQLite (arquivo em ./src/database/database.db gerado pelo Knex).
