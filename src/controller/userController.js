import { user } from "../models/userModels.js"
export const register=async(req,res)=>{
    try {
      const {email,password,username}=req.body
      if(!email){
        return res.status(400).json({
            message:"email is required"
        })
      }  
      if(!password){
        return res.status(400).json({
            message:"password is required"
        })
      }
      if(!username){
        return res.stauts(400).json({
            message:"username is required"
        })
      }
      const userexists=await user.findOne({ email })
      if(userexists){
        res.status(400).json({
            message:"email already exists"
        })
      }
      
    } catch (error) {
        res.status(400).json({
            message:"error to register",
            error:error.message
        })
    }
}


export const login=async()=>{
    
}