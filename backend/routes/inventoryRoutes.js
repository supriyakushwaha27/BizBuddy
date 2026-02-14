import express from "express";
import { setSheetLink } from "../controllers/inventoryController.js";

const router = express.Router();

router.post("/set-sheet", setSheetLink);

export default router;
