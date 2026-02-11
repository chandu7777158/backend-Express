const { default: mongoose } = require("mongoose")
const mongoos=require("mongoose")

const Student=mongoose.Schema({
    name:{
        type:string
    }
})