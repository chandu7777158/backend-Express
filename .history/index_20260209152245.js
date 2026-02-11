const express=require('express')
const app=express()
const port=2001
const cors=require("cors")
const mongoose=require("mongoose")
router=require("../routes/userRoute.js")

//app middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))


//mongodb Connnection
mongoose.connect

//using router
app.use("/",userRoute)

const server=createServer(port,()=>console.log("Server is running in port"),port)
