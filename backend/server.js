import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

import inventoryRoutes from "./routes/inventoryRoutes.js";
import alertRoutes from "./routes/alertRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";
//import aiRoutes from "./routes/aiRoutes.js";

import { startAutoSync } from "./services/autoSync.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/inventory", inventoryRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/activity", activityRoutes);
//app.use("/api/ai", aiRoutes);
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  console.log("Server running 🚀");
  startAutoSync();
});
