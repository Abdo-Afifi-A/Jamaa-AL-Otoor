
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../../models/user.model.js';
import { sendConfirmationEmail } from '../../services/email.service.js';
import ApiError from '../../utils/ApiError.js';
import catchAsync from '../../utils/catchAsync.js';
export const signup = catchAsync(async (req, res, next) => {
  const { username, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new ApiError('هذا البريد الإلكتروني مستخدم بالفعل', 409));
  }

  const hashedPassword = bcrypt.hashSync(password, 8);

  const user = await User.create({
    username,
    email,
    password: hashedPassword,
  });

  const confirmationToken = jwt.sign({ email: user.email }, process.env.JWT_SECRET_KEY, {
    expiresIn: '1h',
  });
  await sendConfirmationEmail(user.email, confirmationToken);

  res.status(201).json({
    success: true,
    message: 'تم التسجيل بنجاح. الرجاء مراجعة بريدك الإلكتروني لتفعيل الحساب.',
  });
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return next(new ApiError('البريد الإلكتروني أو كلمة المرور غير صحيحة', 401));
  }

  if (!user.isEmailConfirmed) {
      return next(new ApiError('الرجاء تفعيل حسابك عبر الرابط المرسل لبريدك الإلكتروني أولاً', 403));
  }

  const isPasswordMatch = bcrypt.compareSync(password, user.password);
  if (!isPasswordMatch) {
    return next(new ApiError('البريد الإلكتروني أو كلمة المرور غير صحيحة', 401));
  }

  const accessToken = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET_KEY, {
    expiresIn: '7d'
  });

  res.status(200).json({
    success: true,
    token: accessToken,
    user: {
        id: user._id,
        username: user.username,
        role: user.role
    }
  });
});


export const confirmEmail = catchAsync(async (req, res, next) => {
    const { token } = req.params;

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        
        const user = await User.findOneAndUpdate(
            { email: decoded.email, isEmailConfirmed: false },
            { isEmailConfirmed: true },
            { new: true }
        );

        if (!user) {
            return next(new ApiError('رابط التفعيل غير صالح أو منتهي الصلاحية', 400));
        }

        res.status(200).send('<h1>تم تفعيل حسابك بنجاح!</h1><p>يمكنك الآن تسجيل الدخول.</p>');

    } catch (error) {
        return next(new ApiError('رابط التفعيل غير صالح أو منتهي الصلاحية', 400));
    }
});