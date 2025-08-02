module.exports = app => {
    const detalles = require("../controllers/detalle_pedido.controller.js");
    var router = require("express").Router();

    router.get("/", detalles.findAll);

    router.get("/:id", detalles.findOne);

    router.delete("/:id", detalles.delete);

    app.use('/api/detalles', router);
};
