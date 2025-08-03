import ApiError from '../utils/ApiError.js';

const sendErrorForDev = (err, res) => {
  res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
};

const sendErrorForProd = (err, res) => {
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  } else {
    console.error('ERROR 💥', err);
    res.status(500).json({
      status: 'error',
      message: 'حدث خطأ ما في الخادم!',
    });
  }
};

const handleCastErrorDB = (err) => new ApiError(`قيمة غير صالحة ${err.value} للمسار ${err.path}!`, 400);

const handleDuplicateFieldsDB = (err) => {
  const value = err.errmsg.match(/(["'])(\\?.)*?\1/)[0];
  return new ApiError(`قيمة الحقل مكررة: ${value}. الرجاء استخدام قيمة أخرى.`, 409);
};

const handleValidationErrorDB = (err) => {
    const errors = Object.values(err.errors).map(el => el.message);
    return new ApiError(`بيانات الإدخال غير صالحة. ${errors.join('. ')}`, 400);
}

const handleJWTError = () => new ApiError('التوقيع الرقمي (Token) غير صالح. الرجاء تسجيل الدخول مرة أخرى.', 401);
const handleJWTExpiredError = () => new ApiError('انتهت صلاحية التوقيع الرقمي (Token). الرجاء تسجيل الدخول مرة أخرى.', 401);


const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    sendErrorForDev(err, res);
  } else if (process.env.NODE_ENV === 'production') {
    let error = { ...err, message: err.message };

    if (error.name === 'CastError') error = handleCastErrorDB(error);
    if (error.code === 11000) error = handleDuplicateFieldsDB(error);
    if (error.name === 'ValidationError') error = handleValidationErrorDB(error);
    if (error.name === 'JsonWebTokenError') error = handleJWTError();
    if (error.name === 'TokenExpiredError') error = handleJWTExpiredError();

    sendErrorForProd(error, res);
  }
};

export default globalErrorHandler;