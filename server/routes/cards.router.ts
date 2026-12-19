import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { checkCard } from "../middlewares/checkCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", cardsController.getAll);
cardsRouter.post("/", checkCard, cardsController.create);
cardsRouter.delete("/:id", cardsController.remove);
