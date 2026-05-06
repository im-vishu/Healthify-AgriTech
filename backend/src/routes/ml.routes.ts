import { Router } from "express";
import { checkMlHealth } from "../controllers/ml.controller";

const router = Router();

router.get("/health", checkMlHealth);

export default router;