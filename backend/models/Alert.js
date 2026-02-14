import mongoose from "mongoose";

const alertSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  message: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Alert", alertSchema);
