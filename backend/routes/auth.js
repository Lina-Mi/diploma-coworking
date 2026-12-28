const express = require("express");
const { register, login } = require("../controllers/authController");

const router = express.Router({ mergeParams: true });

router.post("/register", async (req, res) => {
  try {
    const { user, token } = await register(
      req.body.login,
      req.body.email,
      req.body.password,
    );

    res.send({
      error: null,
      token,
      user: {
        id: user.id,
        login: user.login,
        email: user.email,
        role: user.role,
      },
    });
  } catch (e) {
    res.status(400).send({ error: e.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { user, token } = await login(req.body.email, req.body.password);

    res.send({
      error: null,
      token,
      user: {
        id: user.id,
        login: user.login,
        email: user.email,
        role: user.role,
      },
    });
  } catch (e) {
    res.status(400).send({ error: e.message });
  }
});

module.exports = router;
