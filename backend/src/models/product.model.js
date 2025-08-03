
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'حقل اسم المنتج مطلوب'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'حقل وصف المنتج مطلوب'],
    },
    price: {
      type: Number,
      required: [true, 'حقل سعر المنتج مطلوب'],
      min: [0, 'السعر لا يمكن أن يكون أقل من صفر'],
    },
    imageUrl: {
      type: String,
      required: [true, 'حقل رابط صورة المنتج مطلوب'],
    },
    stock: {
      type: Number,
      required: [true, 'حقل الكمية المتوفرة مطلوب'],
      default: 1,
      min: [0, 'الكمية لا يمكن أن تكون أقل من صفر'],
    },
    createdBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);

export default Product;