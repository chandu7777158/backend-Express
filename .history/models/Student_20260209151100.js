const { default: mongoose } = require("mongoose")
const mongoos=require("mongoose")
const { stringify } = require("node:querystring")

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
    mobilge:{
        type:Number,
        require
    }
})