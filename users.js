const { DataTypes } = require("sequelize");
const sequelize = require("../utill/db.js"); 

const users = sequelize.define("users", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    }
});

module.exports = users;
