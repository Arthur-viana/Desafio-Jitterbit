const mysql = require("mysqlDB");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "senha",
    database: "orders_db"
});

connection.connect((err) => {
    if (err) {
        console.error("Erro ao conectar:", err);
        return;
    }
    console.log("MySQL conectado");
});

module.exports = connection;