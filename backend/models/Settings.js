import mongoose from "mongoose";

const schema = new mongoose.Schema({
  sheetUrl: String
});

export default mongoose.model("Settings", schema);
