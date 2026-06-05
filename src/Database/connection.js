const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("assignment7_db", "root", "password", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

module.exports = sequelize;
