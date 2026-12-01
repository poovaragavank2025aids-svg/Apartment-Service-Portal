
const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors({
    origin: "http://localhost:5178"
}))

app.use(express.json())

app.get("/api/get", (req,res)=>{
    res.status(200).json({
        success: true,
        message:"ok success"
    })
})
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const userRoutes=require("./Routes/userRoutes")
app.use("/api/user",userRoutes)

app.listen(5000,()=>{
    console.log("this is running at port 5000")
})
