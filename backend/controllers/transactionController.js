const transactionModel = require("../models/transactionModel")

async function addTransaction(req,res){
    const { Amount,Type,Category,Description } = req.body
    if(!Amount || !Type || !Category){
        return res.status(403).json({msg:"Missing required Amount,Type or Category"})
    }
    try{
        const NewTransaction = new transactionModel({
            Amount:Amount,
            Type:Type,
            Category:Category,
            Description:Description
        })
        await NewTransaction.save()
        res.status(200).json({msg:"Transaction added successfully!"})
    }
    catch(err){
        res.status(500).json({msg:"Internal server error",error:err.message})
    }
}

async function fetchAllTransaction(req,res){
    try{
        const data = await Transaction.find()
        res.status(201).json({msg:"Fetch data success!",data})
    }
    catch(err){
        res.status(500).json({msg:"Internal server error",error:err.message})
    }
}

async function deleteTransaction(req,res){
    const {id} = req.params
    if(!id){
        return res.status(403).json({msg:"Missing ID parameter"})
    }
    try{
        const target = await Transaction.findByIdAndDelete(id)
        res.status(200).json({msg:"Transaction deleted successfully",target})
    }
    catch(err){
        res.status(500).json({msg:"Internal server error",error:err.message})
    }
}

async function updateTransaction(req,res){
    const {id} = req.params
    const { Amount,Type,Category,Description } = req.body

    if(!id){
        return res.status(403).json({msg:"Missing ID parameter"})
    }
    if(!Amount || !Type || !Category){
        return res.status(403).json({msg:"Missing required Amount,Type or Category"})
    }

    try{
        const target = await Transaction.findByIdAndUpdate(id,{Amount,Type,Category,Description})
        res.status(201).json({msg:"Transaction updated successfully",target})
    }
    catch(err){
        res.status(500).json({msg:"Internal server error",error:err.message})
    }
}

module.exports = { addTransaction,fetchAllTransaction,deleteTransaction,updateTransaction}