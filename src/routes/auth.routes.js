const express = require('express');
const authController = require('../controllers/auth.controller')

const router = express.Router();



//user auth api
router.post('/user/signup',authController.signup);
router.post('/user/login',authController.login);
router.post('/user/logout',authController.logout);

// partner auth api


router.post('/partner/signup',authController.partnerSignup);
router.post('/partner/login',authController.partnerLogin);
router.post('/partner/logout',authController.partnerLogout);











module.exports = router;

