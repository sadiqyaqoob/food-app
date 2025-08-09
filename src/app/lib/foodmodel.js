const { default: mongoose } = require("mongoose");

const foodModel = new mongoose.Schema({
  name: String,
  price: Number,
  img_path: String,
  description: String, // ✅ Spelling fix
  resto_id: mongoose.Schema.Types.ObjectId
});

// ✅ Correct way to export model
export const foodSchema = mongoose.models.foods || mongoose.model("foods", foodModel);
