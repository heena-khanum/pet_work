import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config/jwt.js";

export const signup = async (req, res) => {
  const { name, email, password, address, coordinates } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Email already exists" });

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash, address, coordinates });
  const token = jwt.sign({ id: user._id, email: user.email }, config.secret, { expiresIn: config.expiresIn });
  res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user._id, email: user.email }, config.secret, { expiresIn: config.expiresIn });
  res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
};

export const logout = async (req, res) => {
  res.json({ message: "Logged out" });
};