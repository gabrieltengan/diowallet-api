import { Router } from "express";
import transactionController from "../controllers/transactionController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validationSchemaMiddleare } from "../middlewares/validationSchemaMiddleare.js";
import { CreateTransaction } from "../schemas/validation/CreateTransaction.js";

const transactionRouter = Router()

transactionRouter.use(authMiddleware)

transactionRouter.post("/transactions", validationSchemaMiddleare(CreateTransaction), transactionController.create)
transactionRouter.get("/transactions", transactionController.findAllByUser)
transactionRouter.put("/transactions/:id", transactionController.update)

export default transactionRouter
