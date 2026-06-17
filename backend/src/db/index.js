import mongoose from "mongoose";
import {DB_NAME} from "../constants.js"
const mongoURI = process.env.MONGO_URI;

const connectToMongo = async ()=>{
   try {
      const sanitizedURI = mongoURI ? mongoURI.replace(/:([^@]+)@/, ":******@") : "undefined";
      console.log(`Connecting to MongoDB at: ${sanitizedURI}/${DB_NAME}`);
      const connectionInstance = await mongoose.connect(`${mongoURI}/${DB_NAME}`);
      console.log(`Connected to mongo !! HOST: ${connectionInstance.connection.host}`);
   } catch (error) {
      console.error("Error connecting with database", error);
      process.exit(1);
   }
}

export default connectToMongo