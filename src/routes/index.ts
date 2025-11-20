import { Router } from "express";
import productRouter from "./products-router.js";

const routes = Router();

routes.use("/products", productRouter);

export { routes };
