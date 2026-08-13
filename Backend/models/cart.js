'use strict';

const {
  Model
} = require('sequelize');


module.exports = (sequelize, DataTypes) => {


  class Cart extends Model {


    static associate(models) {


      Cart.belongsTo(models.User,{
        foreignKey:"userId",
        as:"user"
      });


      Cart.hasMany(models.CartItem,{
        foreignKey:"cartId",
        as:"items"
      });


    }


  }


  Cart.init({

    userId:{
      type:DataTypes.INTEGER,
      allowNull:false
    },

    status:{
      type:DataTypes.STRING,
      defaultValue:"active"
    }


  },{
    sequelize,
    modelName:"Cart",
  });


  return Cart;

};