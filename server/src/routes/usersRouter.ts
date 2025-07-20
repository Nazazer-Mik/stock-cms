import { Router } from "express";
import UsersController from "../controllers/usersController";

const router = Router();

router.get("/", UsersController.get);
router.get("/whitelist", UsersController.getWhitelist);

export default router;
