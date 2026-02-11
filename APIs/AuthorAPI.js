import exp from 'express';
import {ArticleModel} from '../models/ArticleModel.js'
import {authenticate,register} from '../services/authService.js'
import { UserTypeModel} from '../models/UserModel.js'
import {checkAuthor} from '../middlewares/checkAuthor.js'
import {verifyToken} from '../middlewares/verifyToken.js'
export const authorRoute=exp.Router()

// register Author(public)
authorRoute.post('/users',async(req,res)=>{
    // get req obj from req
    let userObj=req.body;
    // call register
    const newUserObj=await register({...userObj,role:"AUTHOR"})
    // send res
    res.status(201).json({message:"author created",payload:newUserObj})
})


// create article(protected route)
authorRoute.post('/articles',verifyToken,checkAuthor,async(req,res)=>{
    // get the article from req
    let article=req.body;
    // create article 
    let newArticleDoc=new ArticleModel(article)
    // save
    let createdArticleDoc=await newArticleDoc.save()
    // send res
    res.status(201).json({message:"article created",payload:createdArticleDoc})
})

// read articles of author(protected)
authorRoute.get('/articles/:authorId',verifyToken,checkAuthor,async(req,res)=>{
    // get author id
     let aid=req.params.authorId;
    // read articles by this author which are active
    let articles=await ArticleModel.find({author:aid,isArticleActive:true})
    .populate("author","firstName email")
    // send res
    res.status(200).json({message:"articles",payload:articles})
})

// edit article(protected)
authorRoute.put('/articles',verifyToken,checkAuthor,async(req,res)=>{
    // get modified article frm req
    let {articleId,title,category,content,author}=req.body;
    // find the article
    let articleOfDB=await ArticleModel.findOne({_id:articleId,author:author})
    if(!articleOfDB){
        return res.status(401).json({message:"article not found"})
    }
     // update the article
    let updatedArticle=await ArticleModel.findByIdAndUpdate(articleId,
        {
        $set:{title,category,content}
        }
        ,{new:true})
    // send response
    res.status(200).json({message:"article updated successfully",payload:updatedArticle})

})

// delete article(soft delete) (protected route)
authorRoute.delete('/artId/:artId/authId/:authId',verifyToken,checkAuthor,async(req,res)=>{
    // get modified article frm req
    let {artId,authId}=req.params;
    // find the article
    let articleOfDB=await ArticleModel.findOne({_id:artId,author:authId})
    if(!articleOfDB){
        return res.json({message:"article not found"})
    }
     // delete the article
    let deletedArticle=await ArticleModel.findByIdAndDelete(artId)
    
    // send response
    res.status(200).json({message:"article deleted successfully",payload:deletedArticle})

})
