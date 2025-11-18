import { Router } from "express";
import authController from "../controllers/authController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validationSchemaMiddleare } from "../middlewares/validationSchemaMiddleare.js";
import { CreateUser } from "../schemas/validation/CreateUser.js";
import { AuthUser } from "../schemas/validation/AuthUser.js";

const authRouter = Router()

authRouter.post("/signup", validationSchemaMiddleare(CreateUser), authController.signup)
authRouter.post("/signin", validationSchemaMiddleare(AuthUser), authController.signin)
authRouter.get("/me", authMiddleware, authController.userLogged)

export default authRouter
