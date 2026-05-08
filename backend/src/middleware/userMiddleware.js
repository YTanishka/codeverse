const jwt = require("jsonwebtoken");
const User = require("../models/user");
const redisClient = require("../config/redis")

const userMiddleware = async (req,res,next)=>{

    try{
        
        const {token} = req.cookies;
        if(!token)
            throw new Error("Token is not persent");

        const payload = jwt.verify(token,process.env.JWT_KEY);

        const {_id} = payload;

        if(!_id){
            throw new Error("Invalid token");
        }

        const result = await User.findById(_id);

        if(!result){
            throw new Error("User Doesn't Exist");
        }

        // Redis ke blockList mein persent toh nahi hai

        const IsBlocked = await redisClient.exists(`token:${token}`);

        if(IsBlocked)
            throw new Error("Invalid Token");

        req.result = result;


        next();
    }
    catch(err){
        res.status(401).send("Error: "+ err.message)
    }

}


module.exports = userMiddleware;







/**
 PORT = 3000
DB_CONNECT_STRING = mongodb+srv://coderArmy9:Hunter%409Bhai@codingadda.abxxd9y.mongodb.net/Leetcode
JWT_KEY = 03c70a7a7beeedd6665eceee267e811866a13610bd85f912b7862f1df6b3d9cb
REDIS_PASS = 3OneLYuD7ZEsHmojQQoB20J5cFvLkw2r
JUDGE0_KEY  =a9dc9ee2cbmsh93c758bbc93e83fp134a0ajsnad844bb6b569
GEMINI_KEY = AIzaSyDR33Q-xfeU_3mqEx6fpoVe_AbCdrX-QJQ
# GEMINI_KEY = d6481477-1460-4041-82c7-3e15a24d4802
CLOUDINARY_CLOUD_NAME = de6qzesfj
CLOUDINARY_API_KEY = 422692831876714
CLOUDINARY_API_SECRET = Aep3cBMpI25L8kEqjLT-1SdG6ZM
 */