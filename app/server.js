const express = require("express");
const app = express();
const mongoose = require("./db");
app.get("/", (req, res) => {
  res.send(`
    <h1>Notes App</h1>
    <form method="POST" action="/add">
      <input name="text" placeholder="Enter note" />
      <button>Add</button>
    </form>
  `);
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
app.get("/delete/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.redirect("/");
});
git add app/server.js
git commit -m "Added edit functionality"
git push
