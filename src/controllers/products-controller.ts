import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError";
import { z } from "zod";
import { db } from "../database/knex";

class ProductsController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.query;

      const products = await db<ProductsTable>("products")
        .select()
        .whereLike("name", `%${name ?? ""}%`);

      res.json(products);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        name: z.string().trim().min(2),
        price: z.number().gt(0),
      });

      const { name, price } = bodySchema.parse(req.body);

      await db<ProductsTable>("products").insert({ name, price });

      res.status(201).json();
    } catch (error) {
      next(error);
    }
  }
}

export { ProductsController };
