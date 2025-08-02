module.exports = (sequelize, Sequelize) => {
    const Pedido = sequelize.define("pedido", {
        fecha: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW 
        },
        total: {
            type: Sequelize.FLOAT
        }
    }, {
        tableName: 'pedidos',
        timestamps: false
    });
    return Pedido;
};
