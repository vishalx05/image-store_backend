const dns = require("dns");
const mongoose = require("mongoose");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("Database connected successfully");
    } catch (err) {
        console.log("Database connection failed:", err);
    }
}

module.exports = connectDB;