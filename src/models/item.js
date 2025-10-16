const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,

    },
    video:{
        type:String,
        required:true
    },
    description:{
         type:String
    },
    foodPartner:{
        type: mongoose.Schema.Types.ObjectId,
        ref :"FoodPartner"
    }
})

const itemModel = mongoose.model("item",itemSchema);


module.exports = itemModel;
