const express=require('express')
const app=express()
const port=2001
const cors=require("cors")
const mongoose=require("mongoose")
router=require("../routes/userRoute.js")
const router=require("router")


const server=createServer(port,()=>console.log("Server is running in port"),port)
