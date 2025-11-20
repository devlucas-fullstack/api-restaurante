import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError.js";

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

  // Erro inesperado (ex: bug no código)
  console.error(error);

  return res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
}
