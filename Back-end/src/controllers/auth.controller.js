const AuthService = require('../services/auth.service');

const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;   // <-- req.body.email
    if (!email) throw { status: 400, message: "Email is required" };

    const result = await AuthService.sendOtp(email);
    res.status(200).json({ success: true, message: result.message });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, message: error.message });
  }
};

const verifyOtpAndRegister = async (req, res) => {
  try {
    const user = await AuthService.verifyOtpAndRegister(req.body);
    res.status(201).json({ success: true, message: "User registered", data: user });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await AuthService.login(email, password);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, message: error.message });
  }
};

module.exports = { sendOtp, verifyOtpAndRegister, login };
