const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            family: 4 // Forces IPv4
        });
        // This will ONLY print if the connection is completely successful
        console.log("Connected to MongoDB successfully"); 
    } catch (err) {
        // This catches the connection error and stops the app if it fails
        console.error("MongoDB Connection Failed:", err);
        process.exit(1); 
    }
}

module.exports = connectDB;