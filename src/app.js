require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());

// 🔴 COMMENT BOTH ROUTES
const userRoutes = require("./routes/userRoutes");
// const authRoutes = require("./routes/authRoutes");

// app.use("/auth", authRoutes);
app.use("/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Task 3 API running (JWT Auth)");
});

module.exports = app;
