const { default: mongoose } = require("mongoose")
const mongoose=require("mongoose")

const Student=mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true
    },
    mobile:{
        type:Number
    },
    address:{
        type:String
    },
    class:{
        type:Number
    },
    fatherName:{
        type:String
    },
    fatherMobile:{
        type:Number
    },
    totalMarks:{
        type:Number
    }

})

module.exports=mongoose.model("Student",Student)