import { connectionStr } from "@/app/lib/db";
import FoodDelivery from "@/app/lib/fooddelevieryModel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function POST(request) {
  const payload = await request.json();
  await mongoose.connect(connectionStr);

  if (payload.login) {
    // Login logic
    const user = await FoodDelivery.findOne({
      email: payload.email,
      password: payload.password
    });
    
    if (user) {
      const { password, ...userData } = user.toObject();
      return NextResponse.json({ success: true, result: userData });
    } else {
      return NextResponse.json({ success: false, message: "Invalid credentials" });
    }
  } else {
    // Signup logic
    try {
      const existingUser = await FoodDelivery.findOne({ email: payload.email });
      if (existingUser) {
        return NextResponse.json({ success: false, message: "Email already exists" });
      }

      const newUser = new FoodDelivery(payload);
      const result = await newUser.save();
      const { password, ...userData } = result.toObject();
      
      return NextResponse.json({ success: true, result: userData });
    } catch (err) {
      return NextResponse.json({ success: false, error: err.message });
    }
  }
}