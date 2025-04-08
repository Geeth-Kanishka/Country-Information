const express = require("express");
const cors = require("cors");

const AuthController = require("./src/controllers/authController");
const ApiKeyController = require("./src/controllers/apiController");
const authMiddleware = require("./src/middleware/authMiddleware");
const apiKeyMiddleware = require("./src/middleware/apiKeyMiddleware");
const countryRoutes = require("./src/routes/countryRoutes");
const path = require("path");
const cookieParser = require("cookie-parser");
const app = express();
const PORT = 3000;

const corsOptions = {
  origin: "http://localhost:3001",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

app.post("/register", AuthController.register);

app.post("/login", AuthController.login);

app.post("/logout",authMiddleware, AuthController.logout);

app.post("/apiKeys/create", authMiddleware, ApiKeyController.create);

app.use("/api", authMiddleware, apiKeyMiddleware, countryRoutes);

app.post("/apiKeys/list", authMiddleware, ApiKeyController.getAllKeys);

app.delete("/apiKeys/:id", authMiddleware, ApiKeyController.deleteApiKey);

app.post("/apiKeys/regenerate", authMiddleware, ApiKeyController.regenerateKey);

app.get("/auth/check", authMiddleware, (req, res) => {
  return res.json({ authenticated: true, user: req.user });
});

app.use(express.static(path.join(__dirname, "frontend", "build")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "build", "index.html"));
});
