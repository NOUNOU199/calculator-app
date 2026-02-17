const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Operation = sequelize.define('Operation', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    operand1: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false
    },
    operator: {
        type: DataTypes.STRING(5),
        allowNull: false
    },
    operand2: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false
    },
    result: {
        type: DataTypes.DECIMAL(15, 5),
        allowNull: false
    },
    expression: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'operations',
    timestamps: true,
    updatedAt: false
});

module.exports = Operation;
