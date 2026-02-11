export const verifyUser=(req,res,next)=>{
    let user=req.user.role
    if(user==='user'){
        next()
    }
    else{
       return res.status(400).json({message:"unauthorized user"})
    }
}