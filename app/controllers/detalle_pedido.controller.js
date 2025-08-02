const db = require("../models");
const DetallePedido = db.detalle_pedido;
const Pedido = db.pedidos;
const Producto = db.productos;

exports.findAll = (req, res) => {
    DetallePedido.findAll()
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message || "Error al obtener detalles." }));
};

exports.findOne = (req, res) => {
    const id = req.params.id;
    DetallePedido.findByPk(id)
        .then(data => {
            if (data) res.send(data);
            else res.status(404).send({ message: `No se encontró el detalle con id=${id}.` });
        })
        .catch(err => res.status(500).send({ message: "Error obteniendo el detalle con id=" + id }));
};


exports.delete = async (req, res) => {
    const id = req.params.id;
    try {
        const detalle = await DetallePedido.findByPk(id);
        if (!detalle) {
            return res.status(404).send({ message: "Detalle de pedido no encontrado." });
        }
        await Producto.increment('stock', { by: detalle.cantidad, where: { id: detalle.id_producto } });

        await Pedido.decrement('total', { by: detalle.subtotal, where: { id: detalle.id_pedido } });

        await DetallePedido.destroy({ where: { id: id } });

        res.send({ message: "Producto eliminado del pedido y stock restaurado." });

    } catch (err) {
        res.status(500).send({ message: "Error al eliminar el detalle: " + err.message });
    }
};