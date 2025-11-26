import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError";
import { z } from "zod";
import { db } from "../database/knex";

class ProductsController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.query;

      const products = await db<ProductsRepository>("products")
        .select()
        .whereLike("name", `%${name ?? ""}%`);

      return res.json(products);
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

      await db<ProductsRepository>("products").insert({ name, price });

      return res.status(201).json();
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z
        .string()
        .transform((value) => Number(value))
        .refine((value) => !isNaN(value))
        .parse(req.params.id);

      const bodySchema = z.object({
        name: z.string().trim().min(2),
        price: z.number().gt(0),
      });

      const { name, price } = bodySchema.parse(req.body);

      const products = await db<ProductsRepository>("products")
        .where({ id })
        .select()
        .first();

      if (!products) {
        throw new AppError("product not found");
      }

      await db<ProductsRepository>("products")
        .update({ name, price, update_at: db.fn.now() })
        .where("id", id);

      return res.json();
    } catch (error) {
      next(error);
    }
  }

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      const id = z
        .string()
        .transform((value) => Number(value))
        .refine((value) => !isNaN(value))
        .parse(req.params.id);

      const products = await db<ProductsRepository>("products")
        .where({ id })
        .select()
        .first();

      if (!products) {
        throw new AppError("product not found");
      }

      await db<ProductsRepository>("products").delete().where({ id });

      return res.json();
    } catch (error) {
      next(error);
    }
  }
}

export { ProductsController };
