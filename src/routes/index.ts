import { Router } from "express";
import productsRouter from "./products-router.js";
import tablesRouter from "./tables-router.js";
import tablesSessionsRouter from "./tables-sessions-router.js";

const routes = Router();

routes.use("/products", productsRouter);
routes.use("/tables", tablesRouter);
routes.use("/tables-sessions", tablesSessionsRouter);

export { routes };
