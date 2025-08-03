import express from 'express';
import * as productController from './product.controller.js';
import { auth } from '../../middlewares/auth.middleware.js';
import validate from '../../middlewares/validate.middleware.js';
import { createProductSchema, updateProductSchema } from './product.validation.js';

const router = express.Router();

router
  .route('/')
  .get(productController.getAllProducts)
  .post(auth, validate(createProductSchema), productController.createProduct);

router
  .route('/:id')
  .get(productController.getProductById)
  .put(auth, validate(updateProductSchema), productController.updateProduct)
  .delete(auth, productController.deleteProduct);

export default router;