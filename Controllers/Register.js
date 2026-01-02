const bcrypt = require('bcrypt');
const Users = require('../Models/Users.js');
const jwt = require('jsonwebtoken');

exports.RegisterUser = ( async (req,res)=>{
    const {userName,email,password} = req.body;

    if (!userName || !email || !password) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

     // Check if user already exists
    const existingUser =await Users.findOne({email}); // Use findOne to check for existing user by email
    // returns a single document or null if not found
    // and by defaul null is falsy
    // but if a document is found it is truthy becuaes it is an object

    if(existingUser){
        return res.status(409).json({
            message: "User already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new Users({
        userName,
        email,
        password: hashedPassword
    });

    await newUser.save(); // Save the new user to the database

    return res.status(201).json({
        message:"User registered successfully"
    });
});

exports.LoginUser = (async (req,res)=>{
    const {email,password} = req.body;
    
    if(!email || !password){
        return res.status(400).json({
            message:"Please provide email and password"
        });
    }
    
    const existingUser = await Users.findOne({email});
    if(!existingUser){
        return res.status(401).json({
            message:"Invalid email or password"
        });
    }
    
    const isMatch = await bcrypt.compare(password, existingUser.password);
     if (!isMatch) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const token = jwt.sign(
        {   userId: existingUser._id,
            email: existingUser.email 
        },
         process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );

    return res.status(200).json({
        message: "Login successful",
        token
    });
})
    