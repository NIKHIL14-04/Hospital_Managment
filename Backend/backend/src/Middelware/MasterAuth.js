
import jwt from "jsonwebtoken"
import sendresponse from "../Utils/sendresponse.js"
import DocterModel from "../Superadmin/docter.model.js"
const MasterAuth =async(req,res,next)=>{
try {
const token = req.cookies?.access || 
              req.headers.authorization?.replace(/^Bearer\s+/, "").trim(); if(!token){
    return sendresponse(res,400,false,"token not found")
 }
 let decodeteokn = await jwt.verify(token,process.env.D_ACCESS_TOKEN_KEY)
 if(!decodeteokn){
        return sendresponse(res,400,false,"token not authrized")
 }
 let master = await DocterModel.findById(decodeteokn.id)
 req.docter = master
 next()
} catch (error) {
   console.log(error.message)
return sendresponse(res, 500, false, "something went worng")

}
}

export default MasterAuth