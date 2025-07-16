import { Router } from "express";
import AuthenticationController from "../controllers/authenticationController";

const router = Router();

router.get("/refresh", AuthenticationController.refresh);
router.post("/register", AuthenticationController.registration);
router.post("/login", AuthenticationController.login);

export default router;
