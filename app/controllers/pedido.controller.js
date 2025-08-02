const db = require("../models");
const Pedido = db.pedidos;
const DetallePedido = db.detalle_pedido;
const Producto = db.productos;
const Cliente = db.clientes;
const Op = db.Sequelize.Op;

exports.create = async (req, res) => {
    if (!req.body.id_cliente) {
        return res.status(400).send({ message: "Se necesita el id_cliente para crear un pedido." });
    }
    try {
        const cliente = await Cliente.findByPk(req.body.id_cliente);
        if (!cliente) {
            return res.status(404).send({ message: "Error: El cliente especificado no existe." });
        }
        const pedido = { id_cliente: req.body.id_cliente, fecha: new Date(), total: 0 };
        const data = await Pedido.create(pedido);
        res.send(data);
    } catch (err) {
        res.status(500).send({ message: err.message || "Ocurrió un error al crear el Pedido." });
    }
};

exports.addProduct = async (req, res) => {
    try {
        const id_pedido = req.params.id;
        const { id_producto, cantidad } = req.body;
        if (!id_producto || !cantidad) {
            return res.status(400).send({ message: "Faltan id_producto o cantidad." });
        }
        const pedidoActual = await Pedido.findByPk(id_pedido);
        if (!pedidoActual) {
            return res.status(404).send({ message: "Error: El pedido al que intentas añadir un producto no existe." });
        }
        const producto = await Producto.findByPk(id_producto);
        if (!producto) {
            return res.status(404).send({ message: "Producto no encontrado." });
        }
        if (producto.stock < cantidad) {
            return res.status(400).send({ message: "No hay suficiente stock del producto." });
        }
        const subtotal = producto.precio * cantidad;
        await DetallePedido.create({ id_pedido, id_producto, cantidad, subtotal });
        await Producto.update({ stock: producto.stock - cantidad }, { where: { id: id_producto } });
        await Pedido.update({ total: pedidoActual.total + subtotal }, { where: { id: id_pedido } });
        res.send({ message: "Producto añadido al pedido correctamente!" });
    } catch (err) {
        res.status(500).send({ message: err.message || "Error al añadir producto al pedido." });
    }
};

exports.findAll = (req, res) => {
    Pedido.findAll({ include: [{ model: db.clientes, as: "cliente", attributes: ['nombre'] }] })
        .then(data => { res.send(data); })
        .catch(err => { res.status(500).send({ message: err.message || "Ocurrió un error al obtener los pedidos." }); });
};

exports.findOne = (req, res) => {
    const id = req.params.id;
    Pedido.findByPk(id, { include: ["cliente", { model: db.productos, as: "productos", through: { attributes: ['cantidad', 'subtotal'] } }] })
        .then(data => {
            if (data) { res.send(data); } 
            else { res.status(404).send({ message: `No se encontró el pedido con id=${id}.` }); }
        })
        .catch(err => { res.status(500).send({ message: "Error obteniendo el pedido con id=" + id }); });
};

exports.update = (req, res) => {
    const id = req.params.id;
    Pedido.update(req.body, { where: { id: id } })
        .then(num => {
            if (num == 1) { res.send({ message: "Pedido actualizado correctamente." }); } 
            else { res.send({ message: `No se pudo actualizar el pedido con id=${id}.` }); }
        })
        .catch(err => { res.status(500).send({ message: "Error actualizando el pedido con id=" + id }); });
};

exports.delete = async (req, res) => {
    const id = req.params.id;
    try {
        const pedido = await Pedido.findByPk(id, { include: ["productos"] });
        if (!pedido) {
            return res.status(404).send({ message: `Pedido con id=${id} no encontrado.` });
        }
        for (const producto of pedido.productos) {
            await Producto.increment('stock', { by: producto.detalle_pedido.cantidad, where: { id: producto.id } });
        }
        await Pedido.destroy({ where: { id: id } });
        res.send({ message: "Pedido eliminado correctamente y stock de productos restaurado." });
    } catch (err) {
        res.status(500).send({ message: "Error eliminando el pedido con id=" + id + ": " + err.message });
    }
};