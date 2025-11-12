// backend/server.js
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const signupController = require("./controllers/signup");
const loginController = require("./controllers/login");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
app.post("/signup", signupController.signupUser);
app.post("/login", loginController.loginUser);

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
