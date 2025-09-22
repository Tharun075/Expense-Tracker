const mongoose = require('mongoose')
require('dotenv').config()

async function ConnectToDB(){
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Connection success!")
    }
    catch(err){
        console.log("Failed to connect to DB",err)
    }
}

module.exports = ConnectToDB