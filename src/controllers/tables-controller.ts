import { Request, Response, NextFunction } from "express";
import { db } from "../database/knex";

class TablesController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const tables = await db<TablesRepository>("tables").select();

      res.json(tables);
    } catch (error) {
      next(error);
    }
  }
}

export { TablesController };
