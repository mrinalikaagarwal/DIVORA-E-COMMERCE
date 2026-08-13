'use strict';

const {
  Model
} = require('sequelize');


module.exports = (sequelize, DataTypes) => {


  class Order extends Model {


    static associate(models) {


      Order.belongsTo(models.User,{
        foreignKey:"userId",
        as:"user"
      });


      Order.hasMany(models.OrderItem,{
        foreignKey:"orderId",
        as:"items"
      });


      Order.hasOne(models.Payment,{
        foreignKey:"orderId",
        as:"payment"
      });


    }


  }


  Order.init({

    userId:{
      type:DataTypes.INTEGER,
      allowNull:false
    },

    totalAmount:{
      type:DataTypes.INTEGER
    },

    status:{
      type:DataTypes.STRING,
      defaultValue:"pending"
    },

    address:{
      type:DataTypes.STRING
    }


  },{
    sequelize,
    modelName:'Order'
  });



  return Order;

};