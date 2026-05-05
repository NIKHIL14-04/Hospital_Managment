import mongoose from "mongoose";

const AppointmentSchema = new mongoose.Schema({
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

    date: {
        type: String,
        required: true,
    },

    Time_slot: {
        type: String,
        required: true,
    },

    Docter_id: {
        type: mongoose.Schema.Types.ObjectId,
        Ref: "docter"
    },
    status: {
    type: String,
    enum: ["booked", "cancelled"],
    default: "booked"
}


}, { timestamps: true })

const AppointmentModel = mongoose.model("appointment", AppointmentSchema)
export default AppointmentModel