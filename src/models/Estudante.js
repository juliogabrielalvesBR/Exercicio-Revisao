const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class Estudante extends Model {}

Estudante.init(
  {
    nome: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    idade: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'Estudante',
    tableName: 'Estudantes',
    timestamps: false,
  }
);

module.exports = Estudante;
