
import jwt from 'jsonwebtoken';
import catchAsync from '../utils/catchAsync.js';
import ApiError from '../utils/ApiError.js';
import User from '../models/user.model.js';
import config from '../config/index.js';

export const auth = catchAsync(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new ApiError('غير مصرح لك بالوصول، الرجاء تسجيل الدخول', 401));
  }

  const decoded = jwt.verify(token, config.jwt.secret);

  const currentUser = await User.findById(decoded.userId);
  if (!currentUser) {
    return next(new ApiError('المستخدم صاحب هذا التوكن لم يعد موجودًا', 401));
  }
  
  if (!currentUser.isEmailConfirmed) {
      return next(new ApiError('حسابك غير مفعل', 401));
  }

  req.user = currentUser;
  next();
});


export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return next(new ApiError('ليس لديك صلاحية للقيام بهذا الإجراء', 403));
  }
};