// app/Note.js
const mongoose = require("mongoose");

// Define schema
const noteSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create model
const Note = mongoose.model("Note", noteSchema);

module.exports = Note;
