const express=require('express') //express is the variable the library itself
//You use app to sit there and listen for requests, handle routes, and use middleware.
const app=express() // app is a instance of an express application 
const port=2001
const cors=require("cors")
const mongoose=require("mongoose")
const userRoute=require("./routes/userRoute.js")

//app middleware
//Middleware processes the https requests and responses before they reach you route handlers, 
//so it sits in the middle of request-response cycle that's why it is called middleware.

app.use(cors())  
app.use(express.json()) //json parser
app.use(express.urlencoded({extended:true})) //It parses those "URL encoded" strings into a JavaScript object.

//mongodb Connnection
mongoose.connect("mongodb+srv://chandu2603:9581Chandu@movie-review-cluster.tcn5yoy.mongodb.net/student?appName=movie-review-cluster")
    .then(()=>{
        console.log("Database Created")
    })
    .catch((err)=>{
        console.log(err)
    })

//using router
app.use("/",userRoute)

app.listen(port,()=>console.log("Server is running in port"),port)

/*
The Data Flow Summary

Frontend: User clicks "Update" (Request starts).

Express (req): Receives the ID in params and data in body.

Mongoose: Takes that data and sends a command to MongoDB.

MongoDB: Updates the record and sends the result back to Mongoose.

Express (res): Takes that result and sends a Response back to the Frontend
*/

/*
CORS - Cross-Origin Resource Sharing.
Why you need it: Browsers have a security rule: a website at localhost:3000 (Frontend) 
cannot talk to a server at localhost:2001 (Backend), unless the server explicitly allows it.
After removing Your Frontend will get a "CORS Error" and won't be able to fetch any data.
*/

/*
app.use(express.json())
What it is: The JSON Parser.

Why you need it: When you send data from Postman using the "Raw -> JSON" setting, it arrives at the server as a raw string of text.

The Job: It looks at that incoming string and converts it into a JavaScript Object so you can use req.body.name.

What happens if you remove it: req.body will be undefined.
*/

