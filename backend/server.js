const express = require('express')
const cors = require('cors')
const ConnectToDB = require('./DBConnect/connect')
const TransactionRouter = require('./routes/transactionRoutes')
require('dotenv').config()
const PORT = process.env.PORT
const app = express()

app.use(express.json())

//Test Route

app.get("/test",(req,res)=>{
    res.status(200).json({msg:"Test Route!"})
})

app.use("/",TransactionRouter)

ConnectToDB()
app.listen((PORT)=>{
    console.log(`Server running on http://localhost:${PORT}`)
})