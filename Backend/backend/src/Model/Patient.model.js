import mongoose from "mongoose";
import bcryptjs from "bcrypt";
import jwt from "jsonwebtoken"
const PatientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        Ref:"docter"
    },

}, { timestamps: true })


PatientSchema.pre("save",async function () {
    if(!this.isModified("password")) return 
    this.password = await bcryptjs.hash(this.password,10)
})

PatientSchema.methods.isPasswordCheck = async function (password) {
    if(password){
        return await bcryptjs.compare(password,this.password)
    } 
}

PatientSchema.methods.GenreateAccess = async function () {
    return await jwt.sign({
        _id:this._id,
        name:this.name,
        email:this.email
    },process.env.phone_ACCESS_TOKEN_KEY,{expiresIn:process.env.P_ACCESS_TOKEN_EXPIRE})
}

PatientSchema.methods.RefreshAccess = async function () {
    return await jwt.sign({
        _id:this._id,
    },process.env.P_REFRESH_TOKEN_KEY,{expiresIn:process.env.P_REFRESH_TOKEN_EXPIRE})
}


const PatientModel = mongoose.model("Patient",PatientSchema)
export default PatientModel