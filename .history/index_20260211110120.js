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
        console.log("Database Created with student")
    })
    .catch((err)=>{
        console.log(err)
    })
//using router
app.use("/",userRoute)


app.listen(port,()=>console.log("Server is running in port"),port)

/*
4. The Data Flow Summary
Think of it as a delivery service:

Frontend: User clicks "Update" (Request starts).

Express (req): Receives the ID in params and data in body.

Mongoose: Takes that data and sends a command to MongoDB.

MongoDB: Updates the record and sends the result back to Mongoose.

Express (res): Takes that result and sends a Response back to the Frontend
*/