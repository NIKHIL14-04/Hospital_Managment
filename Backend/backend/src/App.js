import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import DocterRouter from "./Superadmin/docter.router.js"
import PatientRouter from "./Router/Patient.router.js"
const app = express()

app.use(express.json())
app.use(cors({
    credentials:true,
    origin:"*"
}))
app.use(express.urlencoded())
app.use(express.static("Public"))


//docter Routs
app.use("/api/docter",DocterRouter)

//Patient
app.use("/api/Patient",PatientRouter)

export default app