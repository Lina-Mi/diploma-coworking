/* eslint-disable no-undef */
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { generate } = require("../helpers/token");
const ROLES = require("../constants/roles");

async function register(login, email, password) {
  if (!login) {
    throw new Error("Login is required");
  }
  if (!email) {
    throw new Error("Email is required");
  }
  if (!password) {
    throw new Error("Password is required");
  }

  const existing = await User.findOne({ $or: [{ email }, { login }] });
  if (existing) {
    throw new Error("Пользователь с такой почтой или логином уже существует");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ login, email, password: passwordHash });
  const token = generate({ id: user.id, role: user.role });

  return { user, token };
}

async function login(email, password) {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("Пользователь не найден");
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    throw new Error("Неверный пароль");
  }

  const token = generate({ id: user.id, role: user.role });

  return { token, user };
}

module.exports = {
  register,
  login,
};
