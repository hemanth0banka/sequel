const sequelize = require("../util/db.js")
const {DataTypes} = require("sequelize")
const home = sequelize.define('home',{
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    },
    name : {
        type : DataTypes.STRING(255),
        allowNull : true
    }
})
module.exports = home