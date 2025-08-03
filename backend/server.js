import express from 'express';
import cors from 'cors';
import config from './src/config/index.js';
import connectDB from './src/config/db.js';
import ApiError from './src/utils/ApiError.js';
import globalErrorHandler from './src/middlewares/error.middleware.js';

import authRouter from './src/api/auth/auth.routes.js';
import productRouter from './src/api/products/product.routes.js';
import userRouter from './src/api/users/user.routes.js';
import cartRouter from './src/api/cart/cart.routes.js';
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get('/', (req, res) => {
  res.send('Jamaa Al Otor API is running successfully...');
});

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/products', productRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/cart', cartRouter);

app.all('*', (req, res, next) => {
  next(new ApiError(`لا يمكن العثور على المسار ${req.originalUrl} على هذا الخادم!`, 404));
});
app.use(globalErrorHandler);


const PORT = config.port;
const server = app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});


process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(err.name, err.message);

  server.close(() => {
    process.exit(1);
  });

});