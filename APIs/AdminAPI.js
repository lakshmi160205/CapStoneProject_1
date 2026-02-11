import exp from 'express';
import {UserTypeModel} from '../models/UserModel.js'
import {verifyToken} from '../middlewares/verifyToken.js'
import {ArticleModel} from '../models/ArticleModel.js'
export const adminRoute=exp.Router()

// read all articles
adminRoute.get("/articles", verifyToken, async (req, res) => {
  const articles = await ArticleModel.find(); // Fetch all articles from the service
  res.status(200).json({ message: "articles fetched", payload: articles }); // Send response with articles
});
// block the user
adminRoute.put("/block/:id",async(req,res)=>{
    let id=req.params.id;
    // console.log(userId)
    //  let userToBlock= await UserTypeModel.findById(userId)
    //  console.log(userToBlock)
    // if(!userToBlock){
    //     return res.status(400).json({message:"user not found"})
    // }
    let userDeleted=await UserTypeModel.findByIdAndUpdate(id,{$set:{isActive:false}})
    res.status(200).json({message:"user blocked",payload:userDeleted})

})

// unblock user roles
adminRoute.put("/unblock/:id",async(req,res)=>{
    let id=req.params.id;
    // console.log(userId)
     let userToUnBlock= await UserTypeModel.findById(id)
    //  console.log(userToBlock)
    // if(!userToBlock){
    //     return res.status(400).json({message:"user not found"})
    // }
    if(!userToUnBlock){
        return res.json({message:"user not found"})
    }
    let userActivated=await UserTypeModel.findByIdAndUpdate(id,{$set:{isActive:true}})
    res.status(200).json({message:"user unblocked",payload:userActivated})

})
