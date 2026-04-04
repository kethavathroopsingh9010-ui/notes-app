
// app/server.js
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const Note = require("./Note"); // Make sure app/Note.js exists

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect("mongodb://mongo:27017/notes", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error:", err));

// Home page - Add note
app.get("/", (req, res) => {
  res.send(`
  <html>
  <head>
    <title>Notes App</title>
    <style>
      body { font-family: Arial, sans-serif; background: linear-gradient(to right, #74ebd5, #ACB6E5); text-align: center; margin-top: 100px; }
      .container { background: white; padding: 30px; border-radius: 10px; width: 350px; margin: auto; box-shadow: 0 0 10px rgba(0,0,0,0.2); }
      h2 { margin-bottom: 20px; }
      input { padding: 10px; width: 70%; border: 1px solid #ccc; border-radius: 5px; }
      button { padding: 10px 15px; border: none; background: #4CAF50; color: white; border-radius: 5px; cursor: pointer; }
      button:hover { background: #45a049; }
      a { display: block; margin-top: 15px; text-decoration: none; color: #007BFF; font-weight: bold; }
      a:hover { text-decoration: underline; }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>📝 Notes App</h2>
      <form method="POST" action="/add">
        <input name="text" placeholder="Enter note" required />
        <br><br>
        <button type="submit">Add Note</button>
      </form>
      <a href="/notes">View Notes</a>
    </div>
  </body>
  </html>
  `);
});

// Add a new note
app.post("/add", async (req, res) => {
  const { text } = req.body;
  await Note.create({ text });
  res.redirect("/notes");
});

// View all notes
app.get("/notes", async (req, res) => {
  const notes = await Note.find();

  let html = `
  <html>
  <head>
    <title>All Notes</title>
    <style>
      body { font-family: Arial; background: #f4f4f4; text-align: center; }
      .container { width: 400px; margin: auto; margin-top: 50px; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.2); }
      .note { background: #e3f2fd; padding: 10px; border-radius: 5px; margin-bottom: 10px; }
      a { display: inline-block; margin: 5px; text-decoration: none; color: blue; }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>📋 All Notes</h2>
  `;

  notes.forEach(n => {
    html += `
      <div class="note">
        <p>${n.text}</p>
        <a href="/edit/${n._id}">✏️ Edit</a> |
        <a href="/delete/${n._id}">🗑️ Delete</a>
      </div>
    `;
  });

  html += `<a href="/">⬅ Back</a></div></body></html>`;

  res.send(html);
});

// Delete note
app.get("/delete/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.redirect("/notes");
});

// Show edit form
app.get("/edit/:id", async (req, res) => {
  const note = await Note.findById(req.params.id);

  res.send(`
    <h2>Edit Note</h2>
    <form method="POST" action="/update/${note._id}">
      <input name="text" value="${note.text}" required />
      <button type="submit">Update</button>
    </form>
    <a href="/notes">Back</a>
  `);
});

// Update note
app.post("/update/:id", async (req, res) => {
  const { text } = req.body;
  await Note.findByIdAndUpdate(req.params.id, { text });
  res.redirect("/notes");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
