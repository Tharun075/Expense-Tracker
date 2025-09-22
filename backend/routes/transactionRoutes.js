const express = require('express')
const { fetchAllTransaction, addTransaction, deleteTransaction, updateTransaction } = require('../controllers/transactionController')

const TransactionRouter = express.Router()

TransactionRouter.get("/fetchAll",fetchAllTransaction)
TransactionRouter.post("/addTxn",addTransaction)
TransactionRouter.delete("/deleteTxn",deleteTransaction)
TransactionRouter.put("/updateTxn",updateTransaction)

module.exports = TransactionRouter