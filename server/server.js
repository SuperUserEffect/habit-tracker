import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';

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

// A new route for the root URL to provide a friendly landing page
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Habit Tracker API</title>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                    background-color: #f7fafc;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    text-align: center;
                }
                .container {
                    background-color: #ffffff;
                    padding: 40px 60px;
                    border-radius: 12px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    border: 1px solid #e2e8f0;
                }
                h1 {
                    color: #2d3748;
                    font-size: 2.5rem;
                    margin-bottom: 0.5rem;
                }
                p {
                    color: #718096;
                    font-size: 1.1rem;
                    line-height: 1.6;
                }
                .status {
                    display: inline-block;
                    background-color: #48bb78;
                    color: white;
                    padding: 8px 16px;
                    border-radius: 9999px;
                    font-weight: bold;
                    margin-top: 1.5rem;
                }
                a {
                    color: #4299e1;
                    text-decoration: none;
                    font-weight: 500;
                    margin-top: 2rem;
                    display: block;
                }
                a:hover {
                    text-decoration: underline;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Habit Tracker API</h1>
                <p>The backend server for your habit tracker is running successfully.</p>
                <p class="status">Status: Active</p>
                <a href="http://localhost:5173" target="_blank">Go to the Front-End Application</a>
            </div>
        </body>
        </html>
    `);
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
