const express = require('express');
const connectDB = require('./config/db');
const dotenv = require('dotenv')
const userRoutes = require('./routes/userRoutes')
const cors = require('cors');

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

const PREFIX = '/api/v1'

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors(
    {
        origin: ['http://localhost:3000', 'http://localhost:5173'],
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        exposedHeaders: ['Content-Type', 'Authorization'],
        maxAge: 86400,
        preflightContinue: false,
        optionsSuccessStatus: 204,
    }
));
connectDB();


app.use(PREFIX, userRoutes)
app.use(PREFIX + '/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

try{
    app.listen(process.env.PORT, () => {
        console.log(`Server connected on port ${process.env.PORT}`)
    })
} catch (error) {
    console.log('Server connection error:', error);
    process.exit(1);
}


