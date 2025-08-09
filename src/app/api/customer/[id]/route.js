import { NextResponse } from "next/server";
import { connectionStr } from "@/app/lib/db";
import mongoose from "mongoose";
import restaurantsSchema from "@/app/lib/fooddelevieryModel";
import { foodSchema } from "@/app/lib/foodmodel"; // You need to import the food schema

export async function GET(request, content) {
  const id = content.params.id;
  console.log(id);

  await mongoose.connect(connectionStr, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });

  const details = await restaurantsSchema.findOne({ _id: id });
  const foodItem = await foodSchema.find({ resto_id: id });
  return NextResponse.json({ success: true, details, foodItem });
}