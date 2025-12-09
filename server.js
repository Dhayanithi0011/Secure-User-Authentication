import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

// Allow Vite frontend
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

const users = [];

function generateToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
}

function authMiddleware(req, res, next) {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ error: "Not authenticated" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

app.post("/api/signup", async (req, res) => {
  const { username, password } = req.body;
  const exist = users.find(u => u.username === username);
  if (exist) return res.status(409).json({ error: "User exists" });

  const hash = await bcrypt.hash(password, 10);
  users.push({ username, passwordHash: hash });

  res.json({ message: "Signup success" });
});

app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = generateToken({ username });

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax"
  });

  res.json({ message: "Logged in" });
});

app.post("/api/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({ username: req.user.username });
});

app.listen(process.env.PORT, () =>
  console.log("Backend running on http://localhost:" + process.env.PORT)
);
