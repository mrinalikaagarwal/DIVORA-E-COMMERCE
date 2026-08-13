'use strict';

const {
  Model
} = require('sequelize');


module.exports = (sequelize, DataTypes) => {

  class Category extends Model {


    static associate(models) {

      Category.hasMany(models.Product,{
        foreignKey:"categoryId"
      });

    }


  }


  Category.init({

    name:{
      type:DataTypes.STRING,
      allowNull:false
    },

    description:{
      type:DataTypes.STRING
    },

    status:{
      type:DataTypes.STRING,
      defaultValue:"active"
    }


  }, {

    sequelize,
    modelName:'Category',

  });


  return Category;

};