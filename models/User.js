const mongoose=require("mongoose")

const User=mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        unique:true,
        require:true
    },
    password:String
})

module.exports=mongoose.model("User",User)