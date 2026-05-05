import express from "express"
import { Book_Appointment, Cancel_Appointment, GetDoctertList, loginPatient } from "../Controller/Patient.controller.js"
const PatientRouter = express.Router()

PatientRouter.post("/login",loginPatient)
PatientRouter.post("/book_appointment",Book_Appointment)
PatientRouter.patch("/cancel_appointment",Cancel_Appointment)
PatientRouter.patch("/docter_list",GetDoctertList)



export  default PatientRouter