import jwt from 'jsonwebtoken'
import bcrypt from "bcryptjs";
import {UserTypeModel} from "../models/UserModel.js";
import {config} from 'dotenv'
config()

// register function
export const register=async(userObj)=>{
    // create document
const userDoc=new UserTypeModel(userObj);
// validate for  empty passwords
await userDoc.validate();
// hash and replace the plain password
userDoc.password=await bcrypt.hash(userDoc.password,10);
// saving the user document
const created=await userDoc.save();
// convert document into js object because delete can be used only on the js object 
const newUserObj=created.toObject();
// remove password
delete newUserObj.password;
// return user obj without password
return newUserObj;
}

// authenticate function 
export const authenticate=async({email,password})=>{
    // check user with email and role
    const user=await UserTypeModel.findOne({email})
    if(!user){
        const err=new Error("invalid email")
        err.status=401
        throw err
    }
    // compare passwords
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        const err=new Error("invalid password")
        err.status=400
        throw err
    }

    // check isActive state
    if(!user.isActive){
        const err=new Error("iYour account is blocked.Plz contact admin")
        err.status=403
        throw err
    }
    // generate token
    const token=jwt.sign({userId:user._id,
        role:user.role,email:user.email},
        process.env.JWT_SECRET,{
            expiresIn:"1h",
        })
        const userObj=user.toObject()
        delete userObj.password;
    return {token,user:userObj}
}