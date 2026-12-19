import type { Request, Response, NextFunction } from "express";

export function validateCardsQuery(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { hideDone } = req.query;

  if (hideDone !== undefined && hideDone !== "true" && hideDone !== "false") {
    res.status(400).json({ error: "Параметр hideDone должен быть true или false" });
    return;
  }

  next();
}
