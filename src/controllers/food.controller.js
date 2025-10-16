const foodModel = require('../models/item');
const storageServices = require('../services/storage')
const {v4:uuid} = require("uuid")


const createFood = async(req,res) =>{
    console.log(req.foodPartnerFind)

    const fileUploadRes = await storageServices.uploadFile(req.file.buffer,uuid())
    console.log(fileUploadRes)
    res.json({
        msg:"its done"
    })

}

module.exports = {
    createFood
}