import Joi from 'joi';
export const signupSchema = Joi.object({
  username: Joi.string().min(3).max(30).required().messages({
    'string.base': 'اسم المستخدم يجب أن يكون نصاً',
    'string.empty': 'حقل اسم المستخدم لا يمكن أن يكون فارغاً',
    'string.min': 'اسم المستخدم يجب أن يحتوي على 3 أحرف على الأقل',
    'any.required': 'حقل اسم المستخدم مطلوب',
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'الرجاء إدخال بريد إلكتروني صالح',
    'any.required': 'حقل البريد الإلكتروني مطلوب',
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'كلمة المرور يجب أن تحتوي على 6 أحرف على الأقل',
    'any.required': 'حقل كلمة المرور مطلوب',
  }),
});

// مخطط التحقق من بيانات تسجيل الدخول
export const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'الرجاء إدخال بريد إلكتروني صالح',
    'any.required': 'حقل البريد الإلكتروني مطلوب',
  }),
  password: Joi.string().required().messages({
    'any.required': 'حقل كلمة المرور مطلوب',
  }),
});