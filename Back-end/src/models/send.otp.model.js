// src/models/Otp.model.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../loaders/postgres");

const EmailOtp = sequelize.define("EmailOtp", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  email: DataTypes.STRING,
  otp: DataTypes.STRING,
  expires_at: DataTypes.DATE,
  verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: "email_otps",
  timestamps: false
});

module.exports = EmailOtp;
