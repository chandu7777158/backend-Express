const express=require('express')
const app=express()
const port=2001
const cors=require("cors")
const mongoose=require("mongoose")
router=require("../routes/userRoute.js")


const server=createServer(port,()=>console.log("Server is running in port"),port)
