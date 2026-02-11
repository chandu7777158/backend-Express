const express=require('express')
const app=express()
const port=2001
const cors=require("cors")
const mongoose=require("mongoose")
const userRoute=require("./routes/userRoute.js")

//app middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))


//mongodb Connnection
mongoose.connect("mongodb+srv://chandu2603:9581Chandu@movie-review-cluster.tcn5yoy.mongodb.net/student?appName=movie-review-cluster")
    .then(()=>{
        console.log("Database Create with student")
    })
    .then((err)=>{
        console.log(err)
    })
//using router
app.use("/",userRoute)

const server=createServer(port,()=>console.log("Server is running in port"),port)
