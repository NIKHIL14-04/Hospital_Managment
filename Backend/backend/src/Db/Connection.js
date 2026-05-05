import mongoose from "mongoose";
import DataBaseName from "../Constant.js";

const DBconnections =async()=>{
    try {
    const connect = await mongoose.connect(`${process.env.MONGO_URL}/${DataBaseName}`) 
    console.log( "data base is connect", connect.connection.host)    
} catch (error) {
      console.log(error.message,"connection error")  
    }
}

export default DBconnections