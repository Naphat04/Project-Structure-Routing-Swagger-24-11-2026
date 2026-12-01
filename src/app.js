const express = require('express');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const errorHandler = require('./middlewares/errorHandler');
const AppError = require('./utils/AppError');
const cartRoutes = require('./routes/cartRoutes');

const app = express();
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(express.json());
app.use('/api', userRoutes);
app.use('/api', productRoutes);
app.use('/api', cartRoutes);

app.use((req, res, next) => {
    next(new AppError(404, 'ไม่พบเส้นทางที่เรียก'));
});

app.use(errorHandler);
module.exports = app;


