const mongoose = require('mongoose');


const partnerSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }
})

const foorPartner = mongoose.model("FoodPartner",partnerSchema);

module.exports = foorPartner ;