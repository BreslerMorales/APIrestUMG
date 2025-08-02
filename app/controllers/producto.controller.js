const db = require("../models");
const Producto = db.productos;
const Op = db.Sequelize.Op;


exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({ message: "El nombre no puede estar vacío!" });
        return;
    }

    const producto = {
        nombre: req.body.nombre,
        precio: req.body.precio,
        stock: req.body.stock
    };

    Producto.create(producto)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el Producto."
            });
        });
};


exports.findAll = (req, res) => {
    Producto.findAll()
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al obtener los productos."
            });
        });
};


exports.findOne = (req, res) => {
    const id = req.params.id;
    Producto.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontró el producto con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error obteniendo el producto con id=" + id
            });
        });
};


exports.update = (req, res) => {
    const id = req.params.id;
    Producto.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Producto actualizado correctamente." });
            } else {
                res.send({ message: `No se pudo actualizar el producto con id=${id}.` });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error actualizando el producto con id=" + id
            });
        });
};


exports.delete = (req, res) => {
    const id = req.params.id;
    Producto.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Producto eliminado correctamente!" });
            } else {
                res.send({ message: `No se pudo eliminar el producto con id=${id}.` });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error eliminando el producto con id=" + id
            });
        });
};