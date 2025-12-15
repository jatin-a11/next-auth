import { connectToDatabse } from "@/lib/dbConfig/dbConfig";
import User from "@/lib/models/userModel";
import { NextRequest, NextResponse} from "next/server";

connectToDatabse();

export async function POST(request: NextRequest){
  try {

   const reqBody= await request.json()
   const {token} = reqBody;
   console.log("Token received:", token);

   const user = await User.findOne({verifyToken: token, verifyTokenExpiry:{$gt: Date.now()}
   })
   if(!user){
    return NextResponse.json({message:"Invaild or Expired Token"},
      {status:400}
    )
   }

   user.isVerified=true;
   user.verifyToken=undefined;
   user.verifyTokenExpiry=undefined;

   await user.save();

   return NextResponse.json({message:"email verified successfully"})

   


    
  } catch (error) {
    return NextResponse.json({message: "Tnternal Server Error"}, {status:500});
    
  }
}