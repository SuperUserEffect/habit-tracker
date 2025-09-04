const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

// Initialize Express app
const app = express();
const port = 3001;

// Use middleware to enable CORS and parse JSON bodies
app.use(cors());
app.use(express.json());

// Connect to the SQLite database. The database file will be created if it doesn't exist.
const db = new sqlite3.Database('./habits.db', (err) => {
    if (err) {
        console.error("Error opening database " + err.message);
    } else {
        console.log("Connected to the habits database.");
    }
});

// Create the 'habits' table if it doesn't exist.
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS habits (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            completion_date TEXT NOT NULL
        )
    `, (err) => {
        if (err) {
            console.error("Error creating habits table " + err.message);
        } else {
            console.log("Habits table is ready.");
        }
    });
});

// Define API endpoints for the habit tracker
// Get all habits
app.get('/api/habits', (req, res) => {
    const sql = "SELECT * FROM habits";
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Add a new habit
app.post('/api/habits', (req, res) => {
    const { name, completion_date } = req.body;
    if (!name || !completion_date) {
        return res.status(400).json({ error: 'Missing name or completion_date' });
    }
    const sql = `INSERT INTO habits (name, completion_date) VALUES (?, ?)`;
    db.run(sql, [name, completion_date], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ id: this.lastID, name, completion_date });
    });
});

// Delete a habit
app.delete('/api/habits/:id', (req, res) => {
    const { id } = req.params;
    const sql = `DELETE FROM habits WHERE id = ?`;
    db.run(sql, [id], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Habit not found.' });
        }
        res.status(204).send();
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

// Gracefully close the database connection on server shutdown
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error("Error closing database " + err.message);
        } else {
            console.log("Database connection closed.");
            process.exit(0);
        }
    });
});
