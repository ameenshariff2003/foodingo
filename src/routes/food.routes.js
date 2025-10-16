const express = require('express');

const foodController = require('../controllers/food.controller')
const authMiddleware = require('../middleware/auth.middle')
const multer = require("multer");

const router = express.Router();

const upload = multer({
    storage:multer.memoryStorage()
})

router.post('/',authMiddleware.partnerMiddleware, upload.single("video"),foodController.createFood)

module.exports = router;