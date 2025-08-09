// import mongoose from "mongoose"
// import {connectionStr} from "@/app/lib/db";
// import { NextResponse } from "next/server";
// import { foodSchema } from "@/app/lib/foodmodel";


// export async function GET(request,content) {
//   const id = content.params.id
//   let success= false
//   await mongoose.connect(connectionStr,{useNewUrlParser:true});
//   const result = await foodSchema.findOne({_id:id})
//   if(result){
//     success= true;
//   }
//   return NextResponse.json({result,success})
// }

import mongoose from "mongoose";
import { connectionStr } from "@/app/lib/db";
import { NextResponse } from "next/server";
import { foodSchema } from "@/app/lib/foodmodel";

// ✅ GET food item by ID
export async function GET(request, content) {
  const id = content.params.id;
  let success = false;

  await mongoose.connect(connectionStr, { useNewUrlParser: true, useUnifiedTopology: true });
  const result = await foodSchema.findOne({ _id: id });

  if (result) {
    success = true;
  }

  return NextResponse.json({ result, success });
}

// ✅ PUT - Update food item by ID
export async function PUT(request, content) {
  const id = content.params.id;
  const body = await request.json();
  let success = false;

  try {
    await mongoose.connect(connectionStr, { useNewUrlParser: true, useUnifiedTopology: true });

    const updated = await foodSchema.findByIdAndUpdate(
      id,
      {
        name: body.name,
        price: body.price,
        img_path: body.img_path,
        description: body.description,
      },
      { new: true } // return updated document
    );

    if (updated) {
      success = true;
      return NextResponse.json({ success, result: updated });
    } else {
      return NextResponse.json({ success: false, message: "Food item not found" }, { status: 404 });
    }
  } catch (error) {
    console.error("PUT Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
