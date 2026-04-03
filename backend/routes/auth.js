const express = require("express");
const router = express.Router();
const pool = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {
  const { full_name, email, password } = req.body;

  const userExists = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );

  if (userExists.rows.length > 0) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await pool.query(
    "INSERT INTO users (full_name, email, password_hash) VALUES ($1,$2,$3)",
    [full_name, email, hashedPassword]
  );

  res.status(201).json({ message: "User registered successfully" });
});


router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );

  if (user.rows.length === 0) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const valid = await bcrypt.compare(password, user.rows[0].password_hash);

  if (!valid) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { user_id: user.rows[0].user_id, role: user.rows[0].role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({
    jwt_token: token,
    user: {
      user_id: user.rows[0].user_id,
      full_name: user.rows[0].full_name,
      email: user.rows[0].email,
      role: user.rows[0].role,
    },
  });
});

module.exports = router;