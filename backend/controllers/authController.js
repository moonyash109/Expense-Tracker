const User = require("../models/User");
const jwt = require("jsonwebtoken");


// generate Web token
const generateToken = (id) => {
    return jwt.sign( {id}  , process.env.JWT_SECRET , {expiresIn : "10h"});

}

// register User
exports.registerUser = async (req , res) => {
    console.log(req.body);
    const {fullName , email , password , profileImageUrl} = req.body;
    // check if fields are empty or not
    if(!email || !password || !fullName){
        return res.status(400).json({message : "All fields are required"});
    }
    try{
        // check if email already exist
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json("Email already in use")
        } 

        // create the user 
        const user = await User.create({
            fullName , email , password , profileImageUrl,
        });

        res.status(201).json({
            id: user._id,
            user,
            token : generateToken(user._id)
        });
    }
    catch (err){
        res
        .status(500)
        .json({message : "Error Login  User"  , error : err.message})
    }
}

// login user
exports.loginUser = async (req , res) => {
  const {email , password} = req.body;
  if(!email || !password){
    return res.status(400).json({message : "All fields are required"});
  }
  try{
    const user = await User.findOne({email});
    if(!user || !(await user.comparePassword(password))){
        return res.status(400).json({message : "Invalid Credentials"});
    }

    res.status(200).json({
        id:user._id,
        user,
        token : generateToken(user._id)
    });
  }
  catch(err){
     res
        .status(500)
        .json({message : "Error  User"  , error : err.message})
  }
}

// get user info

exports.getUserInfo = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({
      message: "Error retrieving user info",
      error: err.message,
    });
  }
};