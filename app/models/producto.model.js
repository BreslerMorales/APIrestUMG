module.exports = (sequelize, Sequelize) => {
    const Producto = sequelize.define("producto", {
        nombre: {
            type: Sequelize.STRING,
            allowNull: false
        },
        precio: {
            type: Sequelize.FLOAT 
        },
        stock: {
            type: Sequelize.INTEGER 
        }
    }, {
        tableName: 'productos',
        timestamps: false
    });
    return Producto;
};
