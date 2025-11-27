import mongoose from "mongoose";



const Otp=new mongoose.Schema({
    otp:{type:String,required:true},
    used:{type:Boolean,required:false},
    email:{type:String,required:true}
})

export const otp=mongoose.model('otp',Otp)
