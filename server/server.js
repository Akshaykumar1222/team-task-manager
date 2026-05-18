require("dns").setDefaultResultOrder("ipv4first");

require("dotenv").config();

const mongoose = require("mongoose");

const express = require("express");
const cors = require("cors");


const app = express();
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.log(error);
  });

app.use(cors());
app.use(express.json());



let tasks = [];

app.post("/api/login", (req, res) => {
  res.json({
    message: "Login Successful",
  });
});

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const newTask = req.body;

  tasks.push(newTask);

  res.json({
    message: "Task added successfully",
  });
});

app.listen(process.env.PORT, () => {
  console.log(
    `Server running on port ${process.env.PORT}`
  );
});