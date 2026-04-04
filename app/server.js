// app.js
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/notesDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Note Schema & Model
const noteSchema = new mongoose.Schema({
  text: { type: String, required: true },
});

const Note = mongoose.model("Note", noteSchema);

// Home page - create new note
app.get("/", (req, res) => {
  res.send(`
  <html>
  <head>
    <title>Notes App</title>
    <style>
      body { font-family: Arial; background: #f4f4f4; text-align: center; margin-top: 100px; }
      input, button { padding: 10px; border-radius: 5px; border: 1px solid #ccc; margin: 5px; }
      button { cursor: pointer; background: #28a745; color: white; border: none; }
      button:hover { background: #218838; }
      a.notes { display: block; margin-top: 20px; font-weight: bold; text-decoration: none; color: #007BFF; }
      a.notes:hover { text-decoration: underline; }
    </style>
  </head>
  <body>
    <h1>📝 Notes App</h1>
    <form method="POST" action="/add">
      <input type="text" name="text" placeholder="Enter a note" required />
      <button type="submit">Add Note</button>
    </form>
    <a class="notes" href="/notes">View All Notes</a>
  </body>
  </html>
  `);
});

// Add a new note
app.post("/add", async (req, res) => {
  const newNote = new Note({ text: req.body.text });
  await newNote.save();
  res.redirect("/notes");
});

// Show all notes
app.get("/notes", async (req, res) => {
  const notes = await Note.find();

  let html = `
  <html>
  <head>
    <title>All Notes</title>
    <style>
      body { font-family: Arial; background: #f4f4f4; text-align: center; }
      .container { width: 400px; margin: auto; margin-top: 50px; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.2); }
      .note-box { margin: 10px 0; padding: 10px; border: 1px solid #ccc; border-radius: 5px; background: #e3f2fd; display: flex; justify-content: space-between; align-items: center; }
      .note-text { flex: 1; text-align: left; margin-right: 10px; }
      .btn { padding: 5px 10px; border: none; border-radius: 5px; color: white; cursor: pointer; margin-left: 5px; text-decoration: none; }
      .btn-edit { background: #f0ad4e; } .btn-edit:hover { background: #ec971f; }
      .btn-delete { background: #d9534f; } .btn-delete:hover { background: #c9302c; }
      a.back { display: block; margin-top: 15px; text-decoration: none; color: #007BFF; font-weight: bold; } 
      a.back:hover { text-decoration: underline; }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>📋 All Notes</h2>
  `;

  notes.forEach((n) => {
    html += `
      <div class="note-box">
        <div class="note-text">${n.text}</div>
        <div>
          <a class="btn btn-edit" href="/edit/${n._id}">✏️ Edit</a>
          <a class="btn btn-delete" href="/delete/${n._id}">🗑️ Delete</a>
        </div>
      </div>
    `;
  });

  html += `<a class="back" href="/">⬅ Back</a></div></body></html>`;
  res.send(html);
});

// Show edit form
app.get("/edit/:id", async (req, res) => {
  const note = await Note.findById(req.params.id);

  res.send(`
  <html>
  <head>
    <title>Edit Note</title>
    <style>
      body { font-family: Arial, sans-serif; background: linear-gradient(to right, #74ebd5, #ACB6E5); text-align: center; margin-top: 100px; }
      .container { background: white; padding: 30px; border-radius: 10px; width: 350px; margin: auto; box-shadow: 0 0 10px rgba(0,0,0,0.2); }
      h2 { margin-bottom: 20px; }
      input { padding: 10px; width: 80%; border: 1px solid #ccc; border-radius: 5px; margin-bottom: 15px; }
      button { padding: 10px 15px; border: none; background: #f0ad4e; color: white; border-radius: 5px; cursor: pointer; }
      button:hover { background: #ec971f; }
      a.back { display: block; margin-top: 15px; text-decoration: none; color: #007BFF; font-weight: bold; }
      a.back:hover { text-decoration: underline; }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>✏️ Edit Note</h2>
      <form method="POST" action="/update/${note._id}">
        <input name="text" value="${note.text}" required />
        <br>
        <button type="submit">Update</button>
      </form>
      <a class="back" href="/notes">⬅ Back</a>
    </div>
  </body>
  </html>
  `);
});

// Update note
app.post("/update/:id", async (req, res) => {
  await Note.findByIdAndUpdate(req.params.id, { text: req.body.text });
  res.redirect("/notes");
});

// Delete note
app.get("/delete/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.redirect("/notes");
});

// Start server
app.listen(3000, () => {
  console.log("Server started at http://localhost:3000");
});
