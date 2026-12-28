const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();
app.use(cors());

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Connect to the Savanna Brew database
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

const db = pool.promise();

// Homepage test
app.get("/", (req, res) => {
  res.send("Savanna Brew Café backend is running!");
});
// Get all available menu items
app.get('/api/menu', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM menu_items WHERE availability = TRUE'
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Could not retrieve menu items.'
        });
    }
});

// Test database connection
app.get("/api/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 AS result");
    res.json({
      message: "Database connection successful!",
      result: rows[0].result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Database connection failed.",
    });
  }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Savanna Brew server running at http://localhost:${PORT}`);
});
