import express from 'express';
import * as cartController from './cart.controller.js';
import { auth } from '../../middlewares/auth.middleware.js';
import validate from '../../middlewares/validate.middleware.js';
import { addItemSchema } from './cart.validation.js';

const router = express.Router();

router.use(auth);

router.route('/')
  .get(cartController.getCart)
  .post(validate(addItemSchema), cartController.addItemToCart);

router.route('/:productId')
  .delete(cartController.removeItemFromCart);

export default router;