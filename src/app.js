  console.log("🔥 THIS IS TASK 2 APP.JS 🔥");

  require("dotenv").config();
  const express = require("express");
  const userRoutes = require("./routes/userRoutes");

  const app = express();

  app.use(express.json());
  app.use("/users", userRoutes);

  app.get("/", (req, res) => {
    res.send("Task 2 API running");
  });

  module.exports = app;
