import exp from 'express';
import {authenticate,register} from '../services/authService.js'
import { UserTypeModel } from '../models/UserModel.js';
import bcrypt from 'bcryptjs'
export const commonRoute=exp.Router()

// login
commonRoute.post("/login",async(req,res)=>{
    // get user cred obj
    let userCred=req.body;
    let {token,user}=await authenticate(userCred)
    // save token as httpOnly cookie
    res.cookie("token",token,{
        httpOnly:true,
        sameSite:"lax",
        secure:false,
    })
    // send res
    res.status(200).json({message:"login succesful",payload:user})
})

// logout for user,author and admin
commonRoute.get('/logout',(req,res)=>{
    // clear the cookie named 'token'
    res.clearCookie('token',{
            httpOnly:true,
            secure:false,
            sameSite:'lax'   
 }) 
 res.status(200).json({message:"logout successful"})
})

// change password
commonRoute.put('/change-password',async(req,res)=>{
    // get current password and new password
    let {email,currentPassword,newPassword}=req.body
    let dbUser=await UserTypeModel.findOne({email})
    let comparePassword=await bcrypt.compare(currentPassword,dbUser.password)
    // console.log(user)
    if(!comparePassword){
        return res.json({message:"enter the correct password"})
    }
    // check the current password is correct or not
    // replace the current password with new password
    let hashedPassword= await bcrypt.hash(newPassword,10);
    dbUser.password=hashedPassword
    dbUser.save()
     // send res
    res.json({message:"password changed"})
})