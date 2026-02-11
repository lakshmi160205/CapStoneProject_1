import exp from 'express'
import {connect} from 'mongoose';
import {config} from 'dotenv';
import cookieParser from 'cookie-parser';
import {userRoute} from './APIs/UserAPI.js'
import {authorRoute} from './APIs/AuthorAPI.js'
import {adminRoute} from './APIs/AdminAPI.js'
import {commonRoute} from './APIs/commonAPI.js'
config() //process.env

const app=exp();

// add body parser middleware
app.use(exp.json())
// connect APIs
// cookie parser middleware
app.use(cookieParser());
app.use('/user-api',userRoute)
app.use('/author-api',authorRoute)
app.use('/admin-api',adminRoute)
app.use('/common-api',commonRoute)
// connect to db
const connectDB=async()=>{
    try{
    await connect(process.env.DB_URL)
    console.log("DB connection successful")
    // start http server
    app.listen(process.env.PORT,()=>console.log(`server started on port ${process.env.PORT}`))
    }
    catch(err){
    console.log("Error in DB connection",err)   
    }
}
connectDB()

// dealing with invalid path
app.use((req,res,next)=>{
    res.status(400).json({message:`${req.url} is invalid path`})
})

// error handler middleware
app.use((err,req,res,next)=>{
    console.log("err",err)
    res.json({message:"error",reason:err})
})

// app.use((err, req, res, next) => {
//   if (res.headersSent) {
//     return next(err);
//   }

//   // log only in development
//   if (process.env.NODE_ENV === "development") {
//     console.error(err.message);
//   }

//   res.status(err.status || 500).json({
//     error: err.message,
//   });
// });
