import User from '../../models/user.model.js';
import ApiError from '../../utils/ApiError.js';
import catchAsync from '../../utils/catchAsync.js';

export const getAllUsers = catchAsync(async (req, res) => {
  const users = await User.find().select('-password');
  res.status(200).json({ success: true, count: users.length, data: users });
});

export const getUserById = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return next(new ApiError('لم يتم العثور على المستخدم', 404));
    }
    res.status(200).json({ success: true, data: user });
});

export const updateUser = catchAsync(async (req, res, next) => {
  if (req.body.password) {
      return next(new ApiError('لا يمكنك تحديث كلمة المرور من هنا', 400));
  }
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).select('-password');

  res.status(200).json({ success: true, data: user });
});

export const deleteUser = catchAsync(async (req, res, next) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).json({ success: true, data: null });
});