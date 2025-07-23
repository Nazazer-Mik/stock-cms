import { Router } from "express";
import ItemsController from "../controllers/itemsController";

const router = Router();

router.get("/", ItemsController.getAll);
router.post("/", ItemsController.addOne);
router.delete("/", () => {});

export default router;
