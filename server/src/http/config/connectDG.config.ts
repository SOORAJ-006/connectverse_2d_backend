import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config()

export default async function connectDB() {
  try {
     if (!process.env.CONNECTION_STRING) 
      throw new Error("CONNECTION_STRING is not defined in environment variables");
    
    const connect = await mongoose.connect(process.env.CONNECTION_STRING)
    console.log('DB Connected : ' , connect.connection.name);  
  } catch (error) {
    console.error("MongoDB connection error:" , error);
    process.exit(1)
  }

}