const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connect
const MONGO_URL = process.env.MONGO_URL || "mongodb+srv://manseh:manseh123@cluster0.mongodb.net/manseh?retryWrites=true&w=majority";

mongoose.connect(MONGO_URL)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log("Mongo Error:", err));

// Test Route
app.get('/', (req, res) => {
  res.send('Manseh Backend is Running 🚀');
});

app.get('/api/test', (req, res) => {
  res.json({ message: "API Working", status: true });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
