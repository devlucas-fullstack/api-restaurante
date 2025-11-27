import { Router } from "express";
import { OrdersController } from "../controllers/orders-controller.js";

const ordersRoute = Router();
const ordersController = new OrdersController();

ordersRoute.post("/", ordersController.create);
ordersRoute.get("/table-session/:table_session_id", ordersController.index);
ordersRoute.get(
  "/table-session/:table_session_id/total",
  ordersController.show
);

export default ordersRoute;
