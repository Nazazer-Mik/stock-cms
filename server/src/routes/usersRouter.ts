import { Router } from "express";
import UsersController from "../controllers/usersController";

const router = Router();

router.get("/", UsersController.get);

export default router;
