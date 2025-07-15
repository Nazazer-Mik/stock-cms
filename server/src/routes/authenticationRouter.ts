import { Router } from "express";
import AuthenticationController from "../controllers/authenticationController";

const router = Router();

router.get("/refresh", AuthenticationController.refresh);

export default router;
