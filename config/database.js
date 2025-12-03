const Sequelize = require('sequelize');
const sequelize = new Sequelize ({
dialect: 'squlite',
storage: './database.sqlite'});


module.exports = sequelize;