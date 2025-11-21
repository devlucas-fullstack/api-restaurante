import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError.js";
import { ZodError } from "zod";

export function errorHandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (error instanceof AppError) {
    // Erro tratado manualmente
    return res.status(error.statusCode).json({
      status: "error",
      message: error.message,
    });
  }

  if (error instanceof ZodError) {
    return res
      .status(400)
      .json({ message: "validation error", issues: error.format() });
  }

  // Erro inesperado (ex: bug no código)
  console.error(error);

  return res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
}
