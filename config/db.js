const mysql = require('mysql2');

// Create a connection pool for better performance and reliability
const db = mysql.createPool({
    host: 'localhost',         // your MySQL host
    user: 'root',              // your MySQL username
    password: 'password', // your MySQL password
    database: 'authentication', // your database name
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Optional: Test the connection when the app starts
db.getConnection((err, connection) => {
    if (err) {
        console.error('Database connection failed:', err.message);
    } else {
        console.log('Connected to MySQL database.');
        connection.release();
    }
});

module.exports = db;
