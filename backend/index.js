const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "090626",
  database: "test"
});

// connect DB
db.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err.message);
    return;
  }
  console.log("MySQL Connected Successfully!");
});

// POST - insert user
app.post("/users", (req, res) => {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ message: "Name and age are required" });
  }

  const sql = "INSERT INTO users (name, age) VALUES (?, ?)";
  db.query(sql, [name, age], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({
      message: "User inserted successfully",
      userId: result.insertId
    });
  });
});

// GET - fetch users
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// start server
app.listen(3001, () => {
  console.log("Backend running on http://localhost:3001");
});
