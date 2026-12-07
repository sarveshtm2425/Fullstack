const User = require("../models/user")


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

const getuserbyId=async(req,res)=>{
    try{
        const userdata=await User.findById(req.user.id).select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data:userdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const updateuserprofile = async (req,res, next)=>{
    try{
        const {id, name, email, age}=req.body;
        const update = {}
        if(id === undefined){
            return res.status(400).json({
                success:false,
                message:"need id to update"
            })
        }
        if(name !== undefined ) update.name=name;
        if(email !== undefined ) update.email=email;
        if(age !== undefined ) update.age=age;

        if(Object.keys(update).length==0){
            return res.status(400).json({
                success:false,
                message:"no values to be updated"
            })
        }

        const updateduser = await User.findByIdAndUpdate(id, update,
            {
                new:true,
                runValidators:true
            }
        ).select("-password")

        if(!updateduser){
            return res.status(400).json({
                success:false,
                message:"no user found"
            })

        }

        res. status(200).json({
            success:true,
            message:"Data updated"
        })

    }catch(error){
        next(error);
    }
}

module.exports = {getUser , getuserbyId, updateuserprofile};