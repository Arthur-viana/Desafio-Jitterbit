const express = require("express");
const bodyParser = require("body-parser");

const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(bodyParser.json());

app.use("/order", orderRoutes);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});