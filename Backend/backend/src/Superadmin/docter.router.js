import express from "express"
import { CreatePatient, GetPatientList, login, register } from "./docter.controller.js"
import MasterAuth from "../Middelware/MasterAuth.js"
const DocterRouter = express.Router()

DocterRouter.post("/create",register)
DocterRouter.post("/login",login)
DocterRouter.post("/create_Patient",MasterAuth,CreatePatient)
DocterRouter.get("/list_Patient",GetPatientList)

export  default DocterRouter