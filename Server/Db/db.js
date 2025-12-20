const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('trains', 'Anas', 'Anas48', {
  host: 'localhost',
  dialect: 'postgres',
  logging:false,
});

module.exports ={ sequelize};
