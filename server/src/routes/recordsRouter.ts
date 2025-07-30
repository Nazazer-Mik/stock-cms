import { Router } from "express";
import RecordsController from "../controllers/recordsController";

const router = Router();

router.get("/", RecordsController.getAll);
router.get("/:_id", RecordsController.getOne);
router.post("/", RecordsController.createOne);
router.delete("/:_id", RecordsController.deleteOne);

export default router;
