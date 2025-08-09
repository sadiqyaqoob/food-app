import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectionStr } from "@/app/lib/db";
import foodDeliveryModel from "@/app/lib/fooddelevieryModel";

export async function GET(request) {
  let queryParams = request.nextUrl.searchParams;
  console.log(queryParams.get('food'));

  let filter = {};

  if (queryParams.get("location")) {
    let city = queryParams.get("location");
    filter = { city: { $regex: new RegExp(city, 'i') } };
  } else if (queryParams.get("food")) {
    let name = queryParams.get("food");
    // ✅ restaurantName is the correct field
    filter = { restaurantName: { $regex: new RegExp(name, 'i') } };
  }

  await mongoose.connect(connectionStr, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  let result = await foodDeliveryModel.find(filter);

  return NextResponse.json({ success: true, result });
}
