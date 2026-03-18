const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const db = new sqlite3.Database("./database.db");

// Create tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS dentists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    qualification TEXT,
    experience INTEGER,
    clinic TEXT,
    address TEXT,
    location TEXT,
    photo TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patientName TEXT,
    age INTEGER,
    gender TEXT,
    date TEXT,
    dentistName TEXT,
    clinic TEXT
  )`);
});

// =====================
// DENTIST APIs
// =====================

// GET all dentists
app.get("/dentists", (req, res) => {
  db.all("SELECT * FROM dentists", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// POST add dentist
app.post("/dentists", (req, res) => {
  const d = req.body;

  db.run(
    `INSERT INTO dentists (name, qualification, experience, clinic, address, location, photo)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [d.name, d.qualification, d.experience, d.clinic, d.address, d.location, d.photo],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: "Dentist added successfully" });
    }
  );
});

// =====================
// APPOINTMENT APIs
// =====================

// POST create appointment
app.post("/appointments", (req, res) => {
  const a = req.body;

  db.run(
    `INSERT INTO appointments (patientName, age, gender, date, dentistName, clinic)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [a.patientName, a.age, a.gender, a.date, a.dentistName, a.clinic],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: "Appointment booked successfully" });
    }
  );
});

// GET all appointments
app.get("/appointments", (req, res) => {
  db.all("SELECT * FROM appointments", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// =====================
// START SERVER
// =====================

app.listen(5000, () => {
  console.log("Server running on port 5000");
});