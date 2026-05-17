const User = require("../models/user.model");
const bcrypt=require("bcryptjs");
const generateToken=require("../utils/generateToken");

//@desc Register user
//@route POST /api/auth/register
const registerUser=async(req,res)=> {
    try{
        const { name, email, password }=req.body;

        //Check if user exists
        const existingUser= await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        //Hash password
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password, salt);

        //create user
        const user= await User.create({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
        });
    } catch (error){
        res.status(500).json({ message: error.message});
    }
};

const loginUser = async(req, res) => {
    try{
        const { email, password }=req.body;

        //check if user exists
        const user = await User.findOne({ email });
        if(!user){
            return res.status(400).json({ message: "Invalid email or password" });
        }

        //compare password
        const isMatch= await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(400).json({ message: "Invalid email or password" });
        }

        //success
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };
module.exports= { registerUser, loginUser };