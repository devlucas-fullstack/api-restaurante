import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError";

class ProductsController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      res.json({ message: "OK" });
    } catch (error) {
      next(error);
    }
  }
}

export { ProductsController };
