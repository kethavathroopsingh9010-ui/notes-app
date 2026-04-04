const mongoose = require("mongoose");

// This line allows Kubernetes to tell the app where Mongo is
const dbURI = process.env.MONGO_URI || 'mongodb://mongo:27017/notes';

const connectDB = async () => {
  try {
    await mongoose.connect(dbURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Connected to MongoDB at:", dbURI);
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1); // Exit if we can't connect
  }
};

module.exports = connectDB;
