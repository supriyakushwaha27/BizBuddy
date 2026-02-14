import mongoose from "mongoose";

const schema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  itemName: String,
  currentStock: Number,
  avgDailySales: Number,
  reorderLevel: Number,
});

export default mongoose.model("Inventory", schema);
