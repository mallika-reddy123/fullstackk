const mongoose=require("mongoose")  
const userSchema=new mongoose.Schema({
      name:{
        type:String,
        required:true,
      
    }, 
    email:{
        type:String,
        required:true,  
        match:[/@gmail.com/,"email must be valid gmail.com"]
        
    },
    password:{
        type:String,
        required:true,
    },
    age:{
        type:Number,
        required:true
    }
 
}) 
const User=mongoose.model("User",userSchema) 
module.exports=User