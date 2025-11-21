import { Router } from "express";
import { ProductsController } from "../controllers/products-controller.js";

const productRouter = Router();
const productsController = new ProductsController();

productRouter.get("/", productsController.index);
productRouter.post("/", productsController.create);

export default productRouter;
