import dotenv from "dotenv"
import DBconnections from "./src/Db/Connection.js"
import app from "./src/App.js"
dotenv.config({path:"./.env"})
const port = process.env.PORT_ADDRESS
DBconnections().then((res)=>{
app.listen(port,()=>{
    console.log(`server is runing at port ${port}`)
})
}).catch((error)=>{
    console.log(error)
})

