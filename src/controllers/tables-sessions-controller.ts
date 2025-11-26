import { Request, Response, NextFunction } from "express";
import { db } from "../database/knex";

class TablesSessionsController {
  async create(req: Request, res: Response, next: NextFunction) {
    res.status(201).json();
  }
}

export { TablesSessionsController };
