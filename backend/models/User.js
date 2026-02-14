import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,

  sheets: {
    inventory: String,
    payments: String,
    staff: String,
  },
});

export default mongoose.model("User", userSchema);
