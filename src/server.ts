import express from 'express';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import path from 'path';

const app = express();
const port = 8080;

// Middleware to parse URL-encoded bodies (HTML forms)
app.use(express.urlencoded({ extended: true }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

// Create a database connection pool
const pool = mysql.createPool({
    host: process.env.DB_SERVERNAME,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DBNAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

app.post('/register', async (req, res) => {
    const { username, password } = req.body;

    try {
        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert into database
        const [result] = await pool.execute(
            'INSERT INTO users (username, password) VALUES (?, ?)',
            [username, hashedPassword]
        );

        res.send("Registration successful!");
    } catch (error: any) {
        // Handle duplicate username or other DB errors
        if (error.code === 'ER_DUP_ENTRY') {
            res.status(400).send("Error: Username already exists.");
        } else {
            console.error(error);
            res.status(500).send("Error saving to database.");
        }
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});