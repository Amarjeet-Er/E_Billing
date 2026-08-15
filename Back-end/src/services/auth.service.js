const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userRepo = require("../repositories/user.repo");
const otpRepo = require("../repositories/send.otp.repo");
const { sendEmail } = require("../utils/email");
const welcomeEmail = require("../utils/emailTemplates/welcomeEmail");

class AuthService {

  async sendOtp(email) {
    email = email.trim().toLowerCase();
    const existingOtp = await otpRepo.findActiveOtp(email);
    let otp, expiresAt = new Date(Date.now() + 5*60*1000);

    if (existingOtp) {
      otp = existingOtp.otp;
      expiresAt = existingOtp.expires_at;
    } else {
      otp = Math.floor(1000 + Math.random()*9000).toString();
      await otpRepo.create({ email, otp, expires_at: expiresAt });
    }

    await sendEmail({
      to: email,
      subject: "Your OTP - E Billing",
      html: `<h3>Your OTP is <b>${otp}</b> (valid for 5 minutes)</h3>`
    });

    return { message: "OTP sent successfully" };
  }

  async verifyOtpAndRegister(data) {
    let { name, email, password, phone_no, dob, status, otp } = data;

    if (!email || !otp) throw { status: 400, message: "Email and OTP required" };
    email = email.trim().toLowerCase();
    otp = otp.toString().trim();

    const otpData = await otpRepo.findValidOtp(email, otp);
    if (!otpData) throw { status: 400, message: "Invalid OTP or OTP expired" };

    await otpRepo.markVerified(otpData.id);

    if (!name || !password || !phone_no || !dob) throw { status: 400, message: "All fields required" };

    const birthDate = new Date(dob);
    let age = new Date().getFullYear() - birthDate.getFullYear();
    if (age < 18) throw { status: 400, message: "User must be at least 18 years old" };

    if (!/^\d{10}$/.test(phone_no)) throw { status: 400, message: "Phone number must be 10 digits" };

    if (await userRepo.findByEmail(email)) throw { status: 409, message: "Email already exists" };
    if (await userRepo.findByPhone(phone_no)) throw { status: 409, message: "Phone number already exists" };

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userRepo.createUser({
      name, email, phone_no, password: hashedPassword, dob, status: status ?? true
    });

    sendEmail({
      to: email,
      subject: "Welcome to E-Billing 🎉",
      html: welcomeEmail({ name })
    }).catch(()=>{});

    return user;
  }

  async login(email, password) {
    if (!email || !password) throw { status: 400, message: "Email and password required" };
    const user = await userRepo.findByEmail(email);
    if (!user) throw { status: 404, message: "User not found" };
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw { status: 401, message: "Invalid password" };

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return { user, token };
  }
}

module.exports = new AuthService();
