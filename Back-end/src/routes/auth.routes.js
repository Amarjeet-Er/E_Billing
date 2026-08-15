// src/routes/auth.routes.js
const router = require('express').Router();
const authController = require('../controllers/auth.controller');

router.post("/send-otp", authController.sendOtp);
router.post('/register', authController.verifyOtpAndRegister);
router.post('/login', authController.login);

module.exports = router;
