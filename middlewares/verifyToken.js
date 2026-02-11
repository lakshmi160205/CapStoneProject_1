import jwt from 'jsonwebtoken'
import cookieParser from "cookie-parser";

import {config} from 'dotenv'
config()
export const verifyToken=async(req,res,next)=>{
    // read token from request
    let token=req.cookies?.token; //{token:""}
    if(token===undefined){
        return res.status(400).json({message:"unauthorized req.Plz login"})
    }
    // verify the validity of the token(decoding the token)
    let decodedToken=jwt.verify(token,process.env.JWT_SECRET)
    // forward req to next middleware/route
    next();
}