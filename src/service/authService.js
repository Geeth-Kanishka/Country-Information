const UserDAO = require("../models/userModel");
const jwt = require("jsonwebtoken");
const {generateHash, verifypassword} = require('../utility/passwordUtility');

class AuthService {
  async registerUser(name, email, password) {
    const existingUser = await UserDAO.findUserByEmail(email);
    if (existingUser) {
      throw new Error("User already exists");
    }

    //const hashedPassword = await bcrypt.hash(password, 10);
    const hashedPassword = await generateHash(password)
    const userId = await UserDAO.createUser(name, email, hashedPassword);
    return userId;
  }

  async loginUser(email, password) {
    const user = await UserDAO.findUserByEmail(email);
    if (!user) {
      throw new Error("User not found");
    }

    //const isPasswordValid = await bcrypt.compare(password, user.password);
    const isPasswordValid = await verifypassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid password");
    }
    delete user.password;
    const token = jwt.sign({ id: user.id }, "secret-key", { expiresIn: "1m" });
    return token;
  }
}

module.exports = new AuthService();
