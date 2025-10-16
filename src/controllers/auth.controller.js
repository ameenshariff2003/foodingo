const userModel = require('../models/user')
const partnerModel = require("../models/partner")
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken');
const foorPartner = require('../models/partner');
const JTOKEN = process.env.JTOKEN;



const signup = async(req,res)=>{

    const {fullName,email,password} = req.body;

    const isUserDublicate = await userModel.findOne({
        email

    }) 

    if(isUserDublicate){
        return res.status(400).json({
            message:"User already exist"
        })
    }

    const hashedPassword = await  bcrypt.hash(password,10);


    const user = await userModel.create({
        fullName,
        email,
        password:hashedPassword
    });


    const token = jwt.sign({
        id:user._id,

    },JTOKEN)

    res.cookie("token",token)


    res.status(201).json({
        message:"User signup Success!",
        user:{
            _id:user._id,
            email:user.email,
            fillName:user.fullName
        }
    })
}



//login
const login = async(req,res)=>{
    const {email,password} = req.body; 
    const user = await userModel.findOne({
        email
    })

    if(!user){
        res.status(404).json({
            message:"Invalid email or password"
        })
    }
    const isPassValid = await bcrypt.compare(password,user.password);

    if(!isPassValid){
        return res.status(404).json({
            message:"Invalid email or password"
        })
    }
    const token = jwt.sign({
        id:user._id,
        
    },JTOKEN)

    res.cookie("token",token)

    res.status(200).json({
        msg:"user loggedIn success",
        userData :{
            _id:user._id,
            email:user.email,
            name:user.name
        }
    })

}



const logout = async(req,res)=>{
    res.clearCookie("token")
    res.status(200).json({
        msg:"logout success"
    })
}


// Partner auth

const partnerSignup = async(req,res)=>{

    const {fullName,email,password} = req.body;

    const isPartnerDublicate = await partnerModel.findOne({
        email

    }) 

    if(isPartnerDublicate){
        return res.status(400).json({
            message:"Food Partner already exist"
        })
    }

    const hashedPassword = await  bcrypt.hash(password,10);


    const partner = await partnerModel.create({
        fullName,
        email,
        password:hashedPassword
    });


    const token = jwt.sign({
        id:partner._id,

    },JTOKEN)

    res.cookie("token",token)


    res.status(201).json({
        message:"Food partner signup Success!",
        user:{
            _id:partner._id,
            email:partner.email,
            fillName:partner.fullName
        }
    })
}


//partner login

const partnerLogin = async(req,res)=>{
    const {email,password} = req.body; 
    const partner = await foorPartner.findOne({
        email
    })

    if(!partner){
        res.status(404).json({
            message:"Invalid email or password"
        })
    }
    const isPassValid = await bcrypt.compare(password,partner.password);

    if(!isPassValid){
        return res.status(404).json({
            message:"Invalid email or password"
        })
    }
    const token = jwt.sign({
        id:partner._id,
        
    },JTOKEN)

    res.cookie("token",token)

    res.status(200).json({
        msg:"user loggedIn success",
        foodPartner :{
            _id:partner._id,
            email:partner.email,
            name:partner.fullName
        }
    })

}

//partner logout

const partnerLogout = async(req,res)=>{
    res.clearCookie("token")
    res.status(200).json({
        msg:"Partner logout success"
    })
}


module.exports = {signup,login,logout,partnerSignup,partnerLogin,partnerLogout}