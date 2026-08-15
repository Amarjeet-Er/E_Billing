const EmailOtp = require("../models/send.otp.model");
const { Op, Sequelize } = require("sequelize");

class OtpRepository {
  // Active OTP for resend (5 min same OTP)
  async findActiveOtp(email) {
    return EmailOtp.findOne({
      where: {
        email,
        verified: false,
        expires_at: { [Op.gt]: Sequelize.literal("NOW()") }
      },
      order: [["created_at", "DESC"]]
    });
  }

  // Valid OTP check (verify)
  async findValidOtp(email, otp) {
    return EmailOtp.findOne({
      where: {
        email,
        otp,
        verified: false,
        expires_at: { [Op.gt]: Sequelize.literal("NOW()") }
      },
      order: [["created_at", "DESC"]]
    });
  }

  async create(data) {
    return EmailOtp.create(data);
  }

  async markVerified(id) {
    return EmailOtp.update(
      { verified: true },
      { where: { id } }
    );
  }
}

module.exports = new OtpRepository();
