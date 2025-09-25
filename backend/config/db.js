// connct app to database

const mongoose = require("mongoose");
const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI,{});
        console.log("Database connnected");
    }
    catch(err){
        console.error("Error Connecting Database.... " , err);
        process.exit(1);
    }
};

module.exports = connectDB;


