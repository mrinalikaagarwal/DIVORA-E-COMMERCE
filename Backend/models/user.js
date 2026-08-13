'use strict';

const {
  Model
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {

  class User extends Model {

    static associate(models) {

      User.hasMany(models.Review,{
        foreignKey:"userId",
        as:"reviews"
      });

    }

  }


  User.init({

    full_name:{
      type:DataTypes.STRING,
      allowNull:false
    },

    email:{
      type:DataTypes.STRING,
      allowNull:false,
      unique:true
    },

    phone:{
      type:DataTypes.STRING,
      allowNull:false
    },

    password:{
      type:DataTypes.STRING,
      allowNull:false
    },

    role:{
      type:DataTypes.STRING,
      defaultValue:"customer"
    },

    status:{
      type:DataTypes.STRING,
      defaultValue:"active"
    }

  },{
    sequelize,
    modelName:'User',
  });


  return User;

};