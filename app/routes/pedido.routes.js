module.exports = app => {
    const pedidos = require("../controllers/pedido.controller.js");
    var router = require("express").Router();

    router.post("/", pedidos.create);

    router.get("/", pedidos.findAll);

    router.get("/:id", pedidos.findOne);

    router.put("/:id", pedidos.update);

    router.delete("/:id", pedidos.delete);

    router.post("/:id/productos", pedidos.addProduct);

    app.use('/api/pedidos', router);
};
