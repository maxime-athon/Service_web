const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'API Documentation',
        description: 'API documentation for the project'
    },
    host: 'localhost:5000',
    schemes: ['http']
};

const outputFile = './swagger.json';
const routesFiles = ['./index.js'];

swaggerAutogen(outputFile, routesFiles, doc);