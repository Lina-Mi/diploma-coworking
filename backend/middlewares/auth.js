const jwt = require("jsonwebtoken");

module.exports = function auth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Ошибка авторизации" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const verifyResult = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id: verifyResult.id,
      role: verifyResult.role,
    };

    next();
  } catch (error) {
    res.status(401).json({ message: "Ошибка авторизации" });
  }
};
