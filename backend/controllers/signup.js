const SignupModel = require("../models/signup");

exports.signupUser = (req, res) => {
  const { username, email, phone, password } = req.body;

  if (!username || !email || !password)
    return res.status(400).json({ message: "All fields required" });

  SignupModel.createUser(username, email, phone, password, (err, id) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Signup failed" });
    }
    res.json({ message: "User created successfully", userId: id });
  });
};
