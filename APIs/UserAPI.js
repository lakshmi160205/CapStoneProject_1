import exp from 'express';
import {authenticate, register} from '../services/authService.js'
import { verifyToken } from '../middlewares/verifyToken.js';
import {ArticleModel} from '../models/ArticleModel.js'
export const userRoute=exp.Router()

// register user
userRoute.post('/users',async(req,res)=>{
    // get user obj from req
    let userObj=req.body;
    // call register
    const newUserObj=await register({...userObj,role:"USER"})
    // send res
    res.status(201).json({message:"user created",payload:newUserObj})
})

// Read all articles (protected route)
// This route allows authenticated users to fetch all articles.
// The `verifyToken` middleware ensures only users with a valid token can access it.
userRoute.get("/articles", verifyToken, async (req, res) => {
  const articles = await ArticleModel.find(); // Fetch all articles from the service
  res.status(200).json({ message: "articles fetched", payload: articles }); // Send response with articles
});

// Add comment to an article (protected route)
// This route allows authenticated users to add a comment to a specific article.
// The `:id` parameter in the URL identifies which article the comment belongs to.
//Add comments to article

userRoute.put('/articles/:articleId',async(req,res)=>{
    // get the articleId from url path
     let {articleId}=req.params;
     let {author,comment}=req.body;


     let articleOfDB=await ArticleModel.findById(articleId);
     if(!articleOfDB)
     {
           return res.status(401).json({message:"article not found"});
     }
      articleOfDB.comments.push({author,comment})
     let updatedArticle=await articleOfDB.save();
     res.status(200).json({message:"comment added succesfully",payload:updatedArticle})
})