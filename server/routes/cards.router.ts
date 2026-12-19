import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { checkCard } from "../middlewares/checkCard.ts";
import { checkCardDone } from "../middlewares/checkCardDone.ts";
import { validateCardsQuery } from "../middlewares/validateCardsQuery.ts";

export const cardsRouter = Router();

cardsRouter.get("/", validateCardsQuery, cardsController.getAll);
cardsRouter.post("/", checkCard, cardsController.create);
cardsRouter.patch("/:id", checkCardDone, cardsController.updateDone);
cardsRouter.delete("/:id", cardsController.remove);
