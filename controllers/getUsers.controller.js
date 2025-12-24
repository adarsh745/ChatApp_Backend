const User=require('../models/users.models')

const getUsersExpetCurrent=async(req , res)=>
{
    try {

        const getUserLogedIn=req.user._id;
        const filterData=await User.find({_id:{$ne:getUserLogedIn}}).select("-password")
        res.status(200).json(filterData)


        
        
    } catch (error) {
        console.log("error in the getUsers",error)
        res.status(500).json({mesg:"errom in the ggetuser controller ",error})
    }
}


const getAllUsers=async(req , res)=>
{
    try {
        const users=await User.find({});
        res.status(200).json({message:"all users in the database are ",users})
        
    } catch (error) {
        console.log(err);
        res.status(500).json({message:"error in the getUSecontroller",error})
        
    }
}



module.exports={getUsersExpetCurrent,getAllUsers};