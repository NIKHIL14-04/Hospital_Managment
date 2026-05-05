import mongoose from "mongoose";
import bcryptjs from "bcrypt"
import jwt from "jsonwebtoken"
const DocterSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true
    },
        password:{
        type:String,
        required:true
    },
})

DocterSchema.pre("save",async function () {
    if(!this.isModified("password")) return 
    this.password = await bcryptjs.hash(this.password,10)
})

DocterSchema.methods.isPasswordCheck = async function (password) {
    if(password){
        return await bcryptjs.compare(password,this.password)
    } 
}


DocterSchema.methods.GenreateAccess = async function () {
    return await jwt.sign({
        _id:this._id,
        name:this.name,
        email:this.email
    },process.env.D_ACCESS_TOKEN_KEY,{expiresIn:process.env.D_ACCESS_TOKEN_EXPIRE})
}

DocterSchema.methods.RefreshAccess = async function () {
    return await jwt.sign({
        _id:this._id,
    },process.env.D_REFRESH_TOKEN_KEY,{expiresIn:process.env.D_REFRESH_TOKEN_EXPIRE})
}



const DocterModel = mongoose.model("docter",DocterSchema)
export default DocterModel