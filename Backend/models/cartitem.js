'use strict';

const {
  Model
} = require('sequelize');


module.exports = (sequelize, DataTypes) => {


class CartItem extends Model {


static associate(models){


  CartItem.belongsTo(models.Cart,{
    foreignKey:"cartId",
    as:"cart"
  });


  CartItem.belongsTo(models.Product,{
    foreignKey:"productId",
    as:"product"
  });


}


}


CartItem.init({


cartId:{
 type:DataTypes.INTEGER,
 allowNull:false
},


productId:{
 type:DataTypes.INTEGER,
 allowNull:false
},


quantity:{
 type:DataTypes.INTEGER,
 defaultValue:1
},


price:{
 type:DataTypes.INTEGER
}


},{

sequelize,
modelName:"CartItem"

});


return CartItem;


};