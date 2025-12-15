import { connectToDatabse } from "@/lib/dbConfig/dbConfig";
import User from "@/lib/models/userModel";
import { NextRequest, NextResponse} from "next/server";
import {getDataFromToken} from "@/lib/helper/getDataFromToken"


connectToDatabse();

export async function POST(request: NextRequest){
  try {
    const userId =  getDataFromToken(request);
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({user},{status:200});

  } catch (error:any) {
    console.error("ME ROUTE ERROR:", error.message);
    return NextResponse.json({ message: error.message || "Unauthorized"},
      {status:401}
    )
    
  }
}