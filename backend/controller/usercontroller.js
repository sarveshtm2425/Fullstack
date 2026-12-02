const User = require("../models/user")
const bcrypt =  require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()

const registerUser = async(req,res) =>{
    try{
        const {name, email , password, age}=req.body

        /* if(!name|| !email || !password||!age){
            return res.status(400).json({
                success:false,
                message:"Fields are missing",
                
            })
        }
*/
        const existinguser = await User.findOne({email})
  /*      if(existinguser){
            return res.status(409).json({
                success:false,
                message:"user already exists",
                exist:true,
                
            })
        }
*/
           
        const hashpassword =  await bcrypt.hash(password,10);
        const data = new User({
            name,
            email,
            password: hashpassword,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })
    }catch(error){
        
        if(error.name ==="ValidationError"){
            return res.status(400).json({
                success:false,
                message: error.message
            })
        }
        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"email already exist"
            })
        }

        res.status(500).json({
            success:false,
            message: "Registration failed",
            data: error
        })
    }
}

const loginUser = async(req,res)=>{
    try{
        const {email, password}=req.body;
        const user = await User.findOne({email})
        const validpassword = await bcrypt.compare(password,user.password)
        if(!user){
            return res.status(400).json({
                success : false,
                message : "no user id found"
            })
        }
        if(!validpassword){
            return res.status(400).json({
                success: false,
                message: "password is wrong"
            })
        }
        
        const token = jwt.sign({
            id:user_id,
            role:"user"
        },
        process.env.JWT_SECRET,{
            expiresIn: process.env.JWT_SECRET
        }
    )

        res.status(200).json({
            success: true,
            message: "login success",
            token: token,
            user:{
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age    
            }
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: error
        })
    }
}

const getUser= async (req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data displayed successfully",
            data: users
        })


    }catch(error){
        res.status(500).json({
            success:false,
            message:"data display failed",
        })
    }
}

module.exports = {registerUser ,  loginUser , getUser}