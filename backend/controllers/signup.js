// backend/controllers/signup.js
const db = require("../models/signup");
const bcrypt = require("bcrypt");

exports.signupUser = (req, res) => {
  const { name, phone, email, password } = req.body;

  if (!name || !phone || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

   
  const checkQuery = `SELECT * FROM users WHERE email = ? OR phone = ?`;
  db.get(checkQuery, [email, phone], async (err, row) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (row)
      return res
        .status(400)
        .json({ message: "User with this email or phone already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const insertQuery = `INSERT INTO users (name, phone, email, password) VALUES (?, ?, ?, ?)`;
    db.run(insertQuery, [name, phone, email, hashedPassword], (err) => {
      if (err) return res.status(500).json({ message: "Signup failed" });
      res.status(201).json({ message: "User registered successfully!" });
    });
  });
};
