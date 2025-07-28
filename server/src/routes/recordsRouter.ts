import { Router } from "express";
import RecordsController from "../controllers/recordsController";

const router = Router();

// router.get("/", UsersController.get);
router.post("/", RecordsController.createOne);

export default router;
