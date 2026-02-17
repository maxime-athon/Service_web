const dotenv = require('dotenv')
dotenv.config({
    path: '../.env',
    quiet: true
});


const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        mongoose.connect(process.env.DB_URI);
        console.log('Database connected');
    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);
    }
}

module.exports = connectDB;