import { user } from "../models/userModels.js"
import { bcrypthash } from "../utils/hash.js"
import bcrypt from 'bcrypt'
import { maketoken } from "../utils/token.js"
import { generateotp } from "../utils/generate.js"
import { otp } from "../models/otpMoldels.js"
import { sendmail } from "../utils/try.js"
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
        return res.status(400).json({
            message:"username is required"
        })
      }
      const userexists=await user.findOne({ email })
      if(userexists){
        res.status(400).json({
            message:"email already exists"
        })
      }
      const otpgenerate=await generateotp()
      const findopt=await otp.findOne({ email })
      if(findopt){
        await otp.findOneAndUpdate({ email },{ otp:otpgenerate })
      }
      else{
        await otp.create({
            otp:otpgenerate,
            email:email
        })
      }
      const bcryti=await bcrypthash(password)
      const Brocreates=await user.create({
        email:email,
        username:username,
        password:bcryti,
      })
      await sendmail(otpgenerate)
      res.status(200).json({
        message:"successfully created user",
      })
    } catch (error) {
        res.status(400).json({
            message:"error to register",
            error:error.message
        })
    }
}


export const login=async(req,res)=>{
    try {
        const {email,password}=req.body
        if(!email){
            return res.status(400).json({
                message:"pls enter your email"
            })
        }
        if(!password){
            return res.status(400).json({
                message:"pls enter your password"
            })
        }
        const useremail=await user.findOne({ email })
        if(!useremail){
            return res.status(400).json({
                message:"your useremail does not matched"
            })
        }
    
        
        const compare=await bcrypt.compareSync(password,useremail.password)


            const payload={
            email:useremail.email,
            password:useremail.password
        }
        const hellopaytowin=await maketoken(payload)

        res.status(200).json({
            message:"successfull",
            token:hellopaytowin
        })
    } catch (error) {
        res.status(400).json({
            message:"error at login",
            error:error.message
        })
    }
}