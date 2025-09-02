import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  images: {
    type: [String],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  color: {
    type: [String],
    required: true,
  },
  size: {
    type: [String],
    required: true,
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
  },
  isInStock: {
    type: Boolean,
    default: function () {
      return this.stock > 0;
    },
  },
  tags: {
    type: [String],
    default: [],
  },
  collections: {
    type: [String],
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

productSchema.methods.updateStock = function (quantity) {
  this.stock = quantity;
  this.isInStock = this.stock > 0;
  return this.save();
};

const Product = mongoose.model("Product", productSchema);

export default Product;
