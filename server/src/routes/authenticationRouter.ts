import { Router } from "express";
import AuthenticationController from "../controllers/authenticationController";
import AuthMiddleware from "../middlewares/auth-middleware";

const router = Router();

router.get("/refresh", AuthenticationController.refresh);
router.post("/register", AuthenticationController.registration);
router.post("/login", AuthenticationController.login);
router.post("/logout", AuthMiddleware, AuthenticationController.logout);

export default router;
