import { Router } from "express";
import productsRouter from "./products-router.js";
import tablesRouter from "./tables-router.js";

const routes = Router();

routes.use("/products", productsRouter);
routes.use("/tables", tablesRouter);

export { routes };
