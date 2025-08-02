module.exports = (sequelize, Sequelize) => {
    const DetallePedido = sequelize.define("detalle_pedido", {
        cantidad: {
            type: Sequelize.INTEGER
        },
        subtotal: {
            type: Sequelize.FLOAT
        }
    }, {
        tableName: 'detalle_pedido',
        timestamps: false
    });
    return DetallePedido;
};
