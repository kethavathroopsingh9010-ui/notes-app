const express = require("express");
const app = express();
const mongoose = require("./db");
app.get("/", (req, res) => {
  res.send("Notes App Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
