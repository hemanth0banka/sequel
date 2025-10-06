const { Sequelize } = require("sequelize");

const sequelize = new Sequelize('mydb', 'root', '1234', {
    host: '127.0.0.1',
    dialect: 'mysql'
});

(async () => {
    try {
        await sequelize.authenticate();
        console.log(' Database connected');
    } catch (e) {
        console.error(' Connection error:', e);
    }
})();

module.exports = sequelize; 