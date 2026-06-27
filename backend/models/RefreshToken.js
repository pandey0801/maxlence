// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const RefreshToken = sequelize.define('RefreshToken', {
//   id: {
//     type: DataTypes.UUID,
//     defaultValue: DataTypes.UUIDV4,
//     primaryKey: true,
//   },
//   token: {
//     type: DataTypes.STRING,
//     allowNull: false,
//     unique: true,
//   },
//   userId: {
//     type: DataTypes.UUID,
//     allowNull: false,
//     references: { model: 'Users', key: 'id' },
//     onDelete: 'CASCADE',
//   },
//   expiresAt: {
//     type: DataTypes.DATE,
//     allowNull: false,
//   },
// });

// module.exports = RefreshToken;


const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const RefreshToken = sequelize.define(
  "RefreshToken",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    token: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = RefreshToken;