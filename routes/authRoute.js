const {
  registerUsers,
  loginUser,
  refreshToken,
} = require("../controllers/authController");
const { authenticateToken } = require("../middlewares/authmiddleware");
const authRouter = require("express").Router();

authRouter.post("/register", registerUsers);
authRouter.post("/login", loginUser);
authRouter.post("/refresh-token", refreshToken);
authRouter.get("/dashboard", authenticateToken, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }
  res.status(200).json({ message: "Welcome to the admin dashboard" });
});
module.exports = authRouter;
