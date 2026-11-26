const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: { title: 'Project API', version: '1.0.0' },
    },
    apis: [path.join(__dirname, 'routes/*.js')], // ให้อ่าน comment จากไฟล์ใน routes
};

module.exports = swaggerJsdoc(options);