const jwtToken=require("jsonwebtoken")


const User=require('../models/sehema') 
const register = async (req,res)=>{
    const {name,email,password,age}=req.body;  
    try{
        const is_email= await User.findOne({email}) 
        console.log(is_email)  
        if (is_email){
           return res.status(409).json({message:"user already exits"}) 

        } 
        const newUser=new User({
            name,
            email,
            password,
            age 

        }) 
        await newUser.save() 
        res.status(200).json({message:"created successfully"}) 
        }catch(err){ 
            res.status(500).json(err.message);

        }
    

} 
module.exports={register}; 






