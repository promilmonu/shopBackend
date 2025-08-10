const jwt = require("jsonwebtoken");
exports.generateToken = (existingUser) => {
  const payload = {
    id: existingUser._id,
    email: existingUser.email,
    role: existingUser.role,
  };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "10s" });
};


exports.generateRefreshToken = (user) => {
  const payload = {
    id: user._id,
    email: user.email,
    role: user.role,
  };
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
};