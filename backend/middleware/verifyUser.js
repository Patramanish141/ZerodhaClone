const jwt = require("jsonwebtoken");
const User = require("../models/UserModel"); // adjust path if needed

const verifyUser = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "No token. Access denied." });
  }

  jwt.verify(token, process.env.TOKEN_KEY, async (err, data) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token." });
    }

    const user = await User.findById(data.id);
    if (!user) {
      return res.status(403).json({ message: "User not found." });
    }

    req.user = user; // attach user to request for use in route handlers
    next();
  });
};

module.exports = { verifyUser };
