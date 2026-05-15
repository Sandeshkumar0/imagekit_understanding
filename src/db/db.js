import mongoose from "mongoose"
import dotenv from "dotenv";

 const connectDB = async () =>{
    try{
        const url = process.env.MONGO_URI;

    if (!url){
        throw new error("MONGO_URI not found"); 
    }

    await mongoose.connect(url);
    console.log("mongoose connected.")
    }
    catch(error){
       console.log("Database connection error:");
        process.exit(1);
    }
}


export default connectDB;
