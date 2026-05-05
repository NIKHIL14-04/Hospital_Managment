import PatientModel from "../Model/Patient.model.js"
import DocterModel from "../Superadmin/docter.model.js"
import sendresponse from "../Utils/sendresponse.js"


const genrateToken = async (userId) => {
    const Patient = await PatientModel.findById(userId)
    let access = await Patient.GenreateAccess()
    let refresh = await Patient.RefreshAccess()
    Patient.token = refresh
    await Patient.save({ validateBeforeSave: false })
    //   console.log(access,"access")
    //     console.log(refresh,"refresh")


    return { access, refresh }
}

const loginPatient = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return sendresponse(res, 400, false, " all filed are required")
        }
        let checkEmail = await PatientModel.findOne({ email })
        if (!checkEmail) {
            return sendresponse(res, 400, false, "email not found")

        }
        let checkPassword = await checkEmail.isPasswordCheck(password)
        if (!checkPassword) {
            return sendresponse(res, 400, false, "credntial not match")

        }

        const token = await genrateToken(checkEmail._id)
        if (!token) {
            return sendresponse(res, 400, false, "credntial not match")
        }

        let options = {
            httpOnly: true,
            secure: true
        }
        return res.status(200).cookie("access", token.access, options).cookie("refresh", token.refresh, options).json({
            message: "login sucessfully",
            Ac: token.access,
            Rc: token.refresh
        })

    } catch (error) {
        console.log(error.message)
        return sendresponse(res, 500, false, "something went worng")
    }
}


const Book_Appointment = async (req, res) => {
    try {
        const { name, email, phone, date, Time_slot, Docter_id } = req.body;
        const appointment = await AppointmentModel.create({
            name,
            email,
            phone,
            date,
            Time_slot,
            Docter_id
        });

        if (appointment) {
            return sendresponse(res, 201, true, " booked successfully", appointment);
        }

        return sendresponse(res, 400, false, "Failed to book appointment");

    } catch (error) {
        console.error("Booking Error:", error.message);
        return sendresponse(res, 500, false, "Internal server error");
    }
};


const Cancel_Appointment = async (req, res) => {
    try {
        const { id } = req.params; 

        const cancelledAppt = await AppointmentModel.findByIdAndUpdate(
            id,
            { status: "cancelled" },
            { new: true } 
        );

        if (!cancelledAppt) {
            return sendresponse(res, 404, false, " not found");
        }

        return sendresponse(res, 200, true, "cancelled successfully", cancelledAppt);

    } catch (error) {
        console.error("Cancellation Error:", error.message);
        return sendresponse(res, 500, false, "Something went wrong");
    }
};


const GetDoctertList = async (req, res) => {
    try {
        let list = await DocterModel.find()
        if (!list) {
            return sendresponse(res, 400, false, "not found")

        }
            return sendresponse(res, 200, true, "list fetched successfully", list)

    } catch (error) {
        console.log(error.message)
        return sendresponse(res, 500, false, "something went worng")
    }
}

export{
    loginPatient,
    Book_Appointment,
    Cancel_Appointment,
    GetDoctertList
}