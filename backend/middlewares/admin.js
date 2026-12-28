const ROLES = require("../constants/roles");

module.exports = function admin(req, res, next) {
  if (req.user.role !== ROLES.ADMIN) {
    return res.status(403).send({ error: "Доступ запрещён" });
  }
  next();
};
