import { connectionStr } from "@/app/lib/db";
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import foodDeliveryModel from "@/app/lib/fooddelevieryModel"; // ✅ default import of model

export async function GET() {
  try {
    await mongoose.connect(connectionStr, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    let result = await foodDeliveryModel.find(); // ✅ Use model, not schema

    // Capitalize city names
    result = result.map((item) =>
      item?.city
        ? item.city.charAt(0).toUpperCase() + item.city.slice(1).toLowerCase()
        : ""
    );

    // Remove duplicates
    result = [...new Set(result)];

    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message });
  }
}
