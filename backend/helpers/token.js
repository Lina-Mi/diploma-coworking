const jwt = require("jsonwebtoken");

function generate(data) {
  return jwt.sign(data, process.env.JWT_SECRET, { expiresIn: "7d" });
}

function verify(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

module.exports = {
  generate,
  verify,
};
