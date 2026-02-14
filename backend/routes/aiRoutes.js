import express from "express";
import { getRecommendation } from "../controllers/aiController.js";

const router = express.Router();

router.get("/recommendation", getRecommendation);

export default router;
