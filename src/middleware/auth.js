const jwt = require("jsonwebtoken");

const secretKey = process.env.JWT_SECRET || "your_secret_key";

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, secretKey, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

const getUserFromToken = (req) => {
  return req.user;
};

module.exports = { authenticateToken, getUserFromToken };
