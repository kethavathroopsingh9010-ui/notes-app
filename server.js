const express = require("express");
const bodyParser = require("body-parser");
const connectDB = require("./app/db");
const Note = require("./app/Note");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to Database
connectDB();

// --- ROUTES ---

// Home page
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
  try {
    const newNote = new Note({ text: req.body.text });
    await newNote.save();
    res.redirect("/notes");
  } catch (err) {
    res.status(500).send("Error saving note");
  }
});

// Show all notes
app.get("/notes", async (req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 });

  let html = `
    <html>
    <head>
      <title>All Notes</title>
      <style>
        body { font-family: Arial; background: #f4f4f4; text-align: center; }
        .container { width: 450px; margin: auto; margin-top: 50px; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
        .note-box { margin: 10px 0; padding: 15px; border: 1px solid #ccc; border-radius: 5px; background: #e3f2fd; display: flex; justify-content: space-between; align-items: center; }
        .note-text { flex: 1; text-align: left; margin-right: 10px; word-break: break-all; }
        .btn { padding: 5px 10px; border: none; border-radius: 5px; color: white; cursor: pointer; text-decoration: none; font-size: 12px; }
        .btn-edit { background: #f0ad4e; }
        .btn-delete { background: #d9534f; }
        a.back { display: block; margin-top: 15px; text-decoration: none; color: #007BFF; font-weight: bold; }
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

  if (notes.length === 0) html += "<p>No notes found.</p>";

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
          body { font-family: Arial; background: #f4f4f4; text-align: center; margin-top: 100px; }
          .container { background: white; padding: 30px; border-radius: 10px; width: 350px; margin: auto; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
          input { padding: 10px; width: 90%; margin-bottom: 15px; }
          button { padding: 10px 15px; background: #f0ad4e; color: white; border: none; border-radius: 5px; cursor: pointer; }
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
          <a href="/notes">Cancel</a>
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

app.listen(3000, () => {
  console.log("Server started at http://localhost:3000");
});
