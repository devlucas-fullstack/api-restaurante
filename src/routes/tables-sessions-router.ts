import { Router } from "express";
import { TablesSessionsController } from "../controllers/tables-sessions-controller.js";

const tablesSessionsRouter = Router();
const tableSessionsController = new TablesSessionsController();

tablesSessionsRouter.post("/", tableSessionsController.create);
tablesSessionsRouter.get("/", tableSessionsController.index);
tablesSessionsRouter.patch("/:id", tableSessionsController.update);

export default tablesSessionsRouter;
