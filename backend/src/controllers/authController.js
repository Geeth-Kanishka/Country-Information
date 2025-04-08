const AuthService = require("../service/authService");
require("dotenv").config();

class AuthController {
  static async register(req, res) {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({ error: "All fields are required" });
      }
      const userId = await AuthService.registerUser(name, email, password);
      res.status(201).json({ message: "User registered successfully", userId });
    } catch (error) {
      console.error("Registration Error::", error);
      res.status(500).json({ error: error.message });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
      }
      const token = await AuthService.loginUser(email, password);
      res.cookie("authToken", token, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000,
        secure: process.env.NODE_ENV === "production",
        sameSite: "Strict"
      });
      res.status(200).json({ message: "Login successful" });
    } catch (error) {
      console.error("Login Error::", error);
      res.status(500).json({ error: error.message });
    }
  }

  static async logout(req, res) {
    res.clearCookie("authToken");
    res.status(200).json({ message: "User logged out successfully" });
  }
}

module.exports = AuthController;
