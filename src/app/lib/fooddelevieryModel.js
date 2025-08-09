const mongoose = require("mongoose");

const foodDeliverySchema = new mongoose.Schema(
  {
    email: String,
    address: String,
    password: String,
    restaurantName: String,
    city: String,
    contactNo: String,
  },
  { collection: "fooddeleviery" }
);

// Correct export statement
module.exports = mongoose.models.FoodDelivery || 
                mongoose.model("FoodDelivery", foodDeliverySchema);