const User = require("../models/User.model");

class UserRepository {
  async findByEmail(email) {
    return await User.findOne({ where: { email } });
  }

  async findByPhone(phone_no) {
    return await User.findOne({ where: { phone_no } });
  }

  async createUser(data) {
    return await User.create(data);
  }
}

module.exports = new UserRepository();
