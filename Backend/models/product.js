'use strict';

const {
  Model
} = require('sequelize');


module.exports = (sequelize, DataTypes) => {

  class Product extends Model {


    static associate(models) {


      Product.belongsTo(models.Category,{
        foreignKey:"categoryId"
      });


      Product.hasMany(models.Review,{
        foreignKey:"productId",
        as:"reviews"
      });


    }

  }


  Product.init({

    name:{
      type:DataTypes.STRING,
      allowNull:false
    },


    description:{
      type:DataTypes.STRING
    },


    price:{
      type:DataTypes.INTEGER,
      allowNull:false
    },


    image:{
      type:DataTypes.STRING
    },


    stock:{
      type:DataTypes.INTEGER,
      defaultValue:0
    },


    status:{
      type:DataTypes.STRING,
      defaultValue:"active"
    },


    categoryId:{
      type:DataTypes.INTEGER,
      allowNull:false
    }


  },{
    sequelize,
    modelName:'Product',
  });


  return Product;

};