require('dotenv').config()

const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")

const {findUserByEmail,createUser}=require("../models/usermodel")

//Register route 

const register=async(req,res)=>{
    const {email,password}=req.body
    try{
        const existingUser=await findUserByEmail(email)
        if(existingUser) return res.status(400).json({message:"Email Already exists"})
        const hashedpassword=await bcrypt.hash(password,10)
        await createUser(email,hashedpassword)
        return res.status(201).json({message:"User registered successfully"})
    }catch(err){
        return res.status(500).json({message:'server error',error:err.message})
    }

}


// login user

const login=async(req,res)=>{
    const {email,password}=req.body
    try{
        const user=await findUserByEmail(email)
        if (!user) return res.status(400).json({message:"Invalid Credentials"})
         const match = await bcrypt.compare(password,user.password)
        if(!match) return res.status(400).json({message:"Invalid Credentials"})
        const token= jwt.sign({id:user.id,email:user.email},process.env.jwt_secret)
    return res.json({message:"Login Successful", token,user:{id:user.id,email:user.email}})    
    
    }catch(err){
        return res.status(500).json({message:`server error ${err}`})
    }
}

module.exports={register,login}