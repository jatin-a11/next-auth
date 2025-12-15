import mongoose from "mongoose";


export async function connectToDatabse(){
  try {
    await mongoose.connect(process.env.MONGO_URL!);
    console.log("connected to the database successfully");
    const connection = mongoose.connection 

    connection.on("connected",()=>{
      console.log("Mongoose connected to DB");
    })

    connection.on("error", (error)=>{
      console.log("Mongoose connection failed:", error);
      process.exit();
    })
    
  } catch (error) {
    console.log("Something went wrong wile connecting to the database");
    console.log(error);
  }
}