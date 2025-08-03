import Joi from 'joi';

export const updateUserSchema = Joi.object({
  username: Joi.string().min(3).max(30),
  email: Joi.string().email(),
  role: Joi.string().valid('user', 'admin'),
  isEmailConfirmed: Joi.boolean()
}).min(1);