const express = require("express");
const app = express();
const mongoose = require("./db");
app.get("/", (req, res) => {
  res.send("Notes App Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

const noteSchema = new mongoose.Schema({
  text: String,
});

const Note = mongoose.model("Note", noteSchema);

app.use(express.urlencoded({ extended: true }));

app.post("/add", async (req, res) => {
  await Note.create({ text: req.body.text });
  res.redirect("/");
});
