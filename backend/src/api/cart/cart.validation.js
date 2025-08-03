// backend/src/api/cart/cart.validation.js
import Joi from 'joi';

// Joi لا يمكنه التحقق من أن ObjectId موجود فعلاً في قاعدة البيانات،
// لكن يمكنه التحقق من أن شكله صحيح. نستخدم تعبيرًا نمطيًا (regex) لهذا الغرض.
const objectIdPattern = /^[0-9a-fA-F]{24}$/;

// مخطط التحقق من إضافة منتج للسلة
export const addItemSchema = Joi.object({
  productId: Joi.string().pattern(objectIdPattern).required().messages({
    'string.pattern.base': 'معرف المنتج (productId) غير صالح',
    'any.required': 'حقل معرف المنتج (productId) مطلوب',
  }),
  quantity: Joi.number().integer().min(1).required().messages({
    'number.base': 'الكمية يجب أن تكون رقمًا',
    'number.integer': 'الكمية يجب أن تكون رقمًا صحيحًا',
    'number.min': 'الكمية يجب أن تكون 1 على الأقل',
    'any.required': 'حقل الكمية مطلوب',
  }),
});