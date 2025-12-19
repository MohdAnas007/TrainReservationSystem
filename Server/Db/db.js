const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('dummy', 'Anas', 'Anas48', {
  host: 'localhost',
  dialect: 'postgres',
  logging:false,
});

module.exports ={ sequelize};
