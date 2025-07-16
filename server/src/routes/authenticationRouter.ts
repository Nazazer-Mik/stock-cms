import { Router } from "express";
import AuthenticationController from "../controllers/authenticationController";

const router = Router();

router.get("/refresh", AuthenticationController.refresh);
router.post("/register", AuthenticationController.registration);

export default router;
