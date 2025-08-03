import express from 'express';
import * as userController from './user.controller.js';
import { auth, isAdmin } from '../../middlewares/auth.middleware.js';
import validate from '../../middlewares/validate.middleware.js';
import { updateUserSchema } from './user.validation.js';

const router = express.Router();

router.use(auth, isAdmin);

router.route('/')
  .get(userController.getAllUsers);

router.route('/:id')
  .get(userController.getUserById)
  .put(validate(updateUserSchema), userController.updateUser)
  .delete(userController.deleteUser);

export default router;