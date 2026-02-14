import express from "express";
import auth from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

router.post("/set-sheet", auth, async (req, res) => {
  const { sheetId } = req.body;

  await User.findByIdAndUpdate(req.userId, { sheetId });

  res.json({ msg: "Sheet saved" });
});

export default router;
