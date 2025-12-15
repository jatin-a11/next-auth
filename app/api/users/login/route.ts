import { connectToDatabse } from "@/lib/dbConfig/dbConfig";
import User from "@/lib/models/userModel";
import { NextRequest, NextResponse} from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

connectToDatabse();

export async function POST(request: NextRequest){
  try {
   const reqBody= await request.json();
   const {email, password}= reqBody;
   // validation

   const user = await User.findOne({email:email})

   if(!user){
    return NextResponse.json({error:"User does not exist"}, {status:400})
   }

   console.log("User exist");

   const isPasswordCorrect = await bcryptjs.compare(password, user.password);

   if(!isPasswordCorrect){
    return NextResponse.json({error:"Invalid credentials"}, {status:400})
    }
    
   const tokenData ={
    id: user._id.toString(),
    username: user.username,
    email: user.email
   }

   const token =  jwt.sign( tokenData, process.env.TOKEN_SECRET!, {expiresIn:"1d"});

   const response = NextResponse.json({message:"Login successfully", success:true},{status:200});

   response.cookies.set("token", token, {
    httpOnly:true,
     path: "/",         
      sameSite: "lax",
   })

   return response;
   




  } catch (error) {
    return NextResponse.json({message:"Internal server error"}, {status:500});

    
  }
}