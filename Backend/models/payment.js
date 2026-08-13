'use strict';

const {
  Model
} = require('sequelize');


module.exports = (sequelize, DataTypes) => {


class Payment extends Model {


static associate(models){


  Payment.belongsTo(models.Order,{
    foreignKey:"orderId",
    as:"order"
  });


}


}


Payment.init({

orderId:{
 type:DataTypes.INTEGER,
 allowNull:false
},

paymentMethod:{
 type:DataTypes.STRING
},

paymentStatus:{
 type:DataTypes.STRING,
 defaultValue:"pending"
},

transactionId:{
 type:DataTypes.STRING
}


},{

sequelize,
modelName:'Payment'

});


return Payment;


};