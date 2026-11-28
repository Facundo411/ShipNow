import { Router } from "express";
import UserController from "../controllers/UserController.js";

const router = Router();
const userController = new UserController();

router.get("/", userController.getAll.bind(userController));
router.get("/:id", userController.getById.bind(userController));
router.post("/", userController.create.bind(userController));

export default router;