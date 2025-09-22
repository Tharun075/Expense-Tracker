const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
    Amount:{
        type:Number,
        required:true,
    },
    Type:{
        type:String,
    },
    Category:{
        type:String,
        required:true
    },
    Description:{
        type:String,
        required:false
    }
})

const transactionModel = new mongoose.model('Transaction',transactionSchema)

module.exports = transactionModel