import mongoose from 'mongoose'



const User=new mongoose.Schema({
    username:{type:String},
    email:{type:String},
    password:{type:String},
    isuserverified:{type:Boolean,required:true,default:false}
})

export const user=mongoose.model('user',User)