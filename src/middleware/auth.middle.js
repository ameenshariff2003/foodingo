const foodPartner = require('../models/partner');
const jwt = require('jsonwebtoken');

const partnerMiddleware = async(req,res,next)=>{

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            msg:"Please login first"
        })
    }

    try {
        const decode = jwt.verify(token,process.env.JTOKEN);

        const foodPartnerFind = await foodPartner.findById(decode.id);

        req.foodPartnerFind = foodPartnerFind
        next();
        
    } catch (error) {

        return res.status(401).json({
            msg:"token not valid"
        })
        
    }

}


module.exports = {partnerMiddleware}