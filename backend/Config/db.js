const mysql = require("mysql2/promise");

const ConnectDB = mysql.createPool({
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

console.log("Mysql connectés");


module.exports = ConnectDB;