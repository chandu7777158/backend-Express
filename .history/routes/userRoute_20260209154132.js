const express=require("express")
const router=express.Router()

const Student=require("../models/Student.js")

//get request 
    router.get("/get-student", async(req,res)=>{
    //will fetch users from database
    const student=await Student.find() 
    console.log(users)
    return res.status(200).json(users)
})
