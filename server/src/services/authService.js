const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("../config/database");
const { jwtSecret, jwtExpiresIn } = require("../config/env");
const { AppError } = require("../middleware/errorMiddleware");

const generateToken = (user) => {
  return jwt.sign({ id: user.id, role: user.role }, jwtSecret, {
    expiresIn: jwtExpiresIn,
  });
};

const register = async ({ name, email, password, address }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new AppError("An account with this email already exists.", 409);
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, passwordHash, address, role: "USER" },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  const token = generateToken(user);
  return { token, user };
};

const login = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError("Invalid email or password.", 401);
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new AppError("Invalid email or password.", 401);
  }

  const { passwordHash, ...safeUser } = user;
  const token = generateToken(safeUser);
  return {
    token,
    user: { id: safeUser.id, name: safeUser.name, email: safeUser.email, role: safeUser.role },
  };
};

const getMe = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, address: true, role: true, createdAt: true },
  });
  if (!user) throw new AppError("User not found.", 404);
  return user;
};

const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new AppError("User not found.", 404);

  const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!isMatch) throw new AppError("Current password is incorrect.", 400);

  const passwordHash = await bcrypt.hash(newPassword, 10);
  await prisma.user.update({ where: { id: userId }, data: { passwordHash } });

  return { message: "Password changed successfully." };
};

module.exports = { register, login, getMe, changePassword };
