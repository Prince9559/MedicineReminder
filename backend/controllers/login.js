const LoginModel = require("../models/login");

exports.loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  LoginModel.findUserByEmail(email, (err, user) => {
    if (err || !user) return res.status(401).json({ message: "User not found" });

    if (user.password === password) {
      res.json({ message: "Login successful", user });
    } else {
      res.status(401).json({ message: "Invalid password" });
    }
  });
};
