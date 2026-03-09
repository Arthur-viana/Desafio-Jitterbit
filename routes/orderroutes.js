const express = require("express");
const router = express.Router();
const db = require("../db");


// CREATE ORDER
router.post("/", (req, res) => {

    const data = req.body;

    // mapping solicitado
    const order = {
        orderId: data.numeroPedido,
        value: data.valorTotal,
        creationDate: new Date(data.dataCriacao)
    };

    const items = data.items.map(item => ({
        productId: parseInt(item.idItem),
        quantity: item.quantidadeItem,
        price: item.valorItem
    }));


    db.query(
        "INSERT INTO Orders (orderId,value,creationDate) VALUES (?,?,?)",
        [order.orderId, order.value, order.creationDate],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            items.forEach(item => {

                db.query(
                    "INSERT INTO Items (orderId,productId,quantity,price) VALUES (?,?,?,?)",
                    [order.orderId, item.productId, item.quantity, item.price]
                );

            });

            res.json({ message: "Pedido criado com sucesso" });

        }
    );
});


// GET ORDER BY ID
router.get("/:orderId", (req, res) => {

    const orderId = req.params.orderId;

    db.query(
        "SELECT * FROM Orders WHERE orderId=?",
        [orderId],
        (err, order) => {

            if (err) return res.status(500).json(err);

            db.query(
                "SELECT productId,quantity,price FROM Items WHERE orderId=?",
                [orderId],
                (err, items) => {

                    res.json({
                        ...order[0],
                        items: items
                    });

                }
            );
        }
    );
});



// LIST ALL ORDERS
router.get("/list/all", (req, res) => {

    db.query("SELECT * FROM Orders", (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result);

    });

});


// UPDATE ORDER
router.put("/:orderId", (req, res) => {

    const orderId = req.params.orderId;
    const { value } = req.body;

    db.query(
        "UPDATE Orders SET value=? WHERE orderId=?",
        [value, orderId],
        (err) => {

            if (err) return res.status(500).json(err);

            res.json({ message: "Pedido atualizado" });

        }
    );

});


// DELETE ORDER
router.delete("/:orderId", (req, res) => {

    const orderId = req.params.orderId;

    db.query("DELETE FROM Items WHERE orderId=?", [orderId]);

    db.query(
        "DELETE FROM Orders WHERE orderId=?",
        [orderId],
        (err) => {

            if (err) return res.status(500).json(err);

            res.json({ message: "Pedido deletado" });

        }
    );

});


module.exports = router;