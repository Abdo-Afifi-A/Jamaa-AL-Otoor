import Cart from '../../models/cart.model.js';
import Product from '../../models/product.model.js';
import ApiError from '../../utils/ApiError.js';
import catchAsync from '../../utils/catchAsync.js';

export const getCart = catchAsync(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate({
    path: 'items.productId',
    select: 'name price imageUrl'
  });

  if (!cart) {
    return res.status(200).json({ success: true, data: { items: [] } });
  }

  res.status(200).json({ success: true, data: cart });
});

export const addItemToCart = catchAsync(async (req, res, next) => {
  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    return next(new ApiError('لم يتم العثور على المنتج', 404));
  }
  if (product.stock < quantity) {
    return next(new ApiError('الكمية المطلوبة غير متوفرة في المخزون', 400));
  }

  let cart = await Cart.findOne({ user: req.user.id });
  
  if (cart) {
    const itemIndex = cart.items.findIndex(p => p.productId == productId);

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }
    await cart.save();
  } else {
    cart = await Cart.create({
      user: req.user.id,
      items: [{ productId, quantity }]
    });
  }

  res.status(200).json({ success: true, message: 'تمت إضافة المنتج إلى السلة', data: cart });
});


// حذف منتج من السلة
export const removeItemFromCart = catchAsync(async (req, res, next) => {
    const { productId } = req.params;
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
        return next(new ApiError('سلة التسوق فارغة', 404));
    }
    
    // إزالة المنتج من مصفوفة المنتجات
    cart.items = cart.items.filter(item => item.productId.toString() !== productId);
    
    await cart.save();
    
    res.status(200).json({ success: true, message: 'تم حذف المنتج من السلة', data: cart });
});