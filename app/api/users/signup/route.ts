import { connectToDatabse } from "@/lib/dbConfig/dbConfig";
import User from "@/lib/models/userModel";
import { NextRequest, NextResponse} from "next/server";
import bcryptjs from "bcryptjs";
import { sendEmail } from "@/lib/helper/mailer";

connectToDatabse();

export async function POST(request: NextRequest){
  try {
   // const {name, email, password} = await request.json();

   const body = await request.json();
   const {username,email, password} =body;
   console.log(body);

   // validation

   const existingUser = await User.findOne({email: email});
   if(existingUser){
    return NextResponse.json({error: "User already exists"}, {status:400})
   }

   const salt = await bcryptjs.genSalt(10) ;
   const hashedPassword = await bcryptjs.hash(password, salt)

   const newUser =  new User({
    username,
    email,
    password : hashedPassword
   })

   const savedUser = await newUser.save()
   console.log(savedUser)

   // send verification email
   await sendEmail({email , emailType: "VERIFY", userId: savedUser._id})

   return NextResponse.json({message: "User registered successfully",
    success: true,
    savedUser} ,{status:201}
   )

    
  } catch (error) {
    return NextResponse.json({message: "Internal Server Error"}, {status:500});
    
  }
}