import { connectionStr } from "@/app/lib/db";
import { foodSchema } from "@/app/lib/foodmodel";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const resto_id = searchParams.get("resto_id");

  await mongoose.connect(connectionStr);
  const result = await foodSchema.find({ resto_id });
  return NextResponse.json({ result, success: true });
}

export async function POST(request) {
  // ... existing POST code ...
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  await mongoose.connect(connectionStr);
  const result = await foodSchema.findByIdAndDelete(id);
  return NextResponse.json({ result, success: !!result });
}
