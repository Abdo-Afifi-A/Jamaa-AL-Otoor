
import mongoose from 'mongoose';
import validator from 'validator';

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'حقل اسم المستخدم مطلوب'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'حقل البريد الإلكتروني مطلوب'],
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, 'الرجاء إدخال بريد إلكتروني صالح'],
    },
    password: {
      type: String,
      required: [true, 'حقل كلمة المرور مطلوب'],
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    isEmailConfirmed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);

export default User;