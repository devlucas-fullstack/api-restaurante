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
      const { table_session_id } = req.params;

      const orders = await db("orders")
        .select(
          "orders.id",
          "orders.table_session_id",
          "tables.table_number",
          "orders.product_id",
          "products.name",
          "orders.quantity",
          "orders.price",
          db.raw("(orders.price * orders.quantity) as total"),
          "orders.created_at",
          "orders.updated_at"
        )
        .innerJoin("products", "products.id", "orders.product_id")
        .innerJoin(
          "tables_sessions",
          "tables_sessions.id",
          "orders.table_session_id"
        )
        .innerJoin("tables", "tables.id", "tables_sessions.table_id")
        .where({ table_session_id })
        .orderBy("orders.created_at", "desc");

      return res.json(orders);
    } catch (error) {
      next(error);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const { table_session_id } = req.params;

      const result = await db("orders")
        .select(
          db.raw("COALESCE(SUM(orders.price * orders.quantity), 0) AS total"),
          db.raw("COALESCE(SUM(orders.quantity), 0) AS quantity")
        )
        .where({ table_session_id })
        .first();

      return res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

export { OrdersController };
