import Product from '../../models/product.model.js';
import ApiError from '../../utils/ApiError.js';
import catchAsync from '../../utils/catchAsync.js';

export const getAllProducts = catchAsync(async (req, res) => {
  const products = await Product.find().populate('createdBy', 'username');
  res.status(200).json({ success: true, count: products.length, data: products });
});

export const getProductById = catchAsync(async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return next(new ApiError('لم يتم العثور على المنتج', 404));
  }
  res.status(200).json({ success: true, data: product });
});

export const createProduct = catchAsync(async (req, res) => {
  req.body.createdBy = req.user.id; 
  const newProduct = await Product.create(req.body);
  res.status(201).json({ success: true, data: newProduct });
});

export const updateProduct = catchAsync(async (req, res, next) => {
  let product = await Product.findById(req.params.id);

  if (!product) {
    return next(new ApiError('لم يتم العثور على المنتج', 404));
  }

  if (product.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ApiError('ليس لديك صلاحية لتعديل هذا المنتج', 403));
  }

  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, data: product });
});

// حذف منتج
export const deleteProduct = catchAsync(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new ApiError('لم يتم العثور على المنتج', 404));
  }
  
  // التحقق من الصلاحية: هل المستخدم هو مالك المنتج أو أدمن؟
  if (product.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ApiError('ليس لديك صلاحية لحذف هذا المنتج', 403));
  }

  await product.deleteOne(); // Mongoose v6+

  res.status(204).json({ success: true, data: null }); // 204 No Content
});