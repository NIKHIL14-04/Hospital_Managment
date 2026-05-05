import PatientModel from "../Model/Patient.model.js"
import sendresponse from "../Utils/sendresponse.js"
import DocterModel from "./docter.model.js"


const register = async (req, res) => {
    try {
        const { email, password } = req.body
        const create = await DocterModel.create({
            email,
            password
        })
        if (create) {
            return sendresponse(res, 200, true, "created", create)
        }
        return sendresponse(res, 400, false, " not created")

    } catch (error) {
        console.log(error.message)
        return sendresponse(res, 500, false, "something went worng")

    }
}


const genrateToken = async (userId) => {
    const Docter = await DocterModel.findById(userId)
    let access = await Docter.GenreateAccess()
    let refresh = await Docter.RefreshAccess()
    Docter.token = refresh
    await Docter.save({ validateBeforeSave: false })
    return { access, refresh }
}


const login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return sendresponse(res, 400, false, " all filed are required")
        }
        let checkEmail = await DocterModel.findOne({ email })
        if (!checkEmail) {
            return sendresponse(res, 400, false, "email not found")

        }
        let checkPassword = await checkEmail.isPasswordCheck(password)
        if (!checkPassword) {
            return sendresponse(res, 400, false, "credntial not match")

        }

        const token = await genrateToken(checkEmail._id)
        console.log(token)
        if (!token) {
            return sendresponse(res, 400, false, "credntial not match")
        }

        let options = {
            httpOnly: true,
            secure: true
        }
        return res.status(200).cookie("access", token.access, options).cookie("refresh", token.refresh, options).json({
            message: "login sucessfully",
            Ac: token?.access,
            Rc: token?.refresh
        })


    } catch (error) {
        console.log(error.message)
        return sendresponse(res, 500, false, "something went worng")
    }
}


const CreatePatient = async (req, res) => {
    try {
        const { name, email, phone,password } = req.body
        const {docter_id} = req.docter
        console.log(docter_id)
        if ([name, email, phone].some((f) => !f || f.trim() == "")) {
            return sendresponse(res, 400, false, " all filed are required")
        }
        let checkEmail = await PatientModel.findOne({ email })
        if (checkEmail) {
            return sendresponse(res, 400, false, "this email alredy exist")

        }
        const create = await PatientModel.create({
            email,
            name,
            phone,
            password
        })
        if (create) {
            return sendresponse(res, 200, true, "created", create)
        }
        return sendresponse(res, 400, false, " not created")

    } catch (error) {
        console.log(error.message)
        return sendresponse(res, 500, false, "something went worng")
    }
}

const GetPatientList = async (req, res) => {
    try {
        let list = await PatientModel.find()
        if (!list) {
            return sendresponse(res, 400, false, "not found")

        }
            return sendresponse(res, 200, true, "list fetched successfully", list)

    } catch (error) {
        console.log(error.message)
        return sendresponse(res, 500, false, "something went worng")
    }
}

export {
    register,
    login,
  CreatePatient,
  GetPatientList
}