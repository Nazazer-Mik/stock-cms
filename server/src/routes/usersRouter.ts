import { Router } from "express";
import UsersController from "../controllers/usersController";

const router = Router();

router.get("/", UsersController.get);
router.get("/whitelist", UsersController.getWhitelist);
router.post("/whitelist", UsersController.addWhitelist);
router.delete("/whitelist", UsersController.deleteWhitelist);

export default router;
