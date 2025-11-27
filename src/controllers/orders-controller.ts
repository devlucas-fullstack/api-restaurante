import { Request, Response, NextFunction } from "express";
import { db } from "../database/knex";
import { z } from "zod";
import { AppError } from "../utils/appError";

class OrdersController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        table_session_id: z.number(),
        product_id: z.number(),
        quantity: z.number(),
      });

      const { table_session_id, product_id, quantity } = bodySchema.parse(
        req.body
      );

      const session = await db<TablesSessionsRepository>("tables_sessions")
        .where({ id: table_session_id })
        .first();

      if (!session) {
        throw new AppError("session table not found");
      }

      if (session.closed_at) {
        throw new AppError("this table is already closed");
      }

      const products = await db("products").where({ id: product_id }).first();

      if (!products) {
        throw new AppError("product not found");
      }

      await db<OrdersRepository>("orders").insert({
        table_session_id,
        product_id,
        quantity,
        price: products.price,
      });

      return res.status(201).json();
    } catch (error) {
      next(error);
    }
  }

  async index(req: Request, res: Response, next: NextFunction) {
    try {
      return res.json();
    } catch (error) {
      next(error);
    }
  }
}

export { OrdersController };
